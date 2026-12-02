import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  FolderGit2,
  Loader2,
  Map,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Streamdown } from "streamdown";
import {
  useCareer,
  courses,
  milestones,
  getCareerMilestones,
} from "@/lib/career";
import { trpc } from "@/lib/trpc";

export default function CareerAgent() {
  const { state } = useCareer();
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const mutation = trpc.career.chat.useMutation();
  const send = async (text = input) => {
    if (!text.trim() || mutation.isPending) return;
    const next = [
      ...messages,
      { role: "user" as const, content: text.trim() },
    ].slice(-18);
    setMessages(next);
    setInput("");
    setError("");
    try {
      const r = await mutation.mutateAsync({
        messages: next,
        context: JSON.stringify({
          profile: {
            name: state.name.slice(0, 100),
            goal: state.goal,
            headline: state.headline.slice(0, 200),
            bio: state.bio.slice(0, 1200),
            skills: state.skills.slice(0, 20),
            completed: state.completed,
            courseProgress: state.courseProgress,
            projects: state.projects.slice(0, 8).map(p => ({
              title: p.title.slice(0, 120),
              description: p.description.slice(0, 250),
              skills: p.skills.slice(0, 10),
              status: p.status,
            })),
            saved: state.saved,
            applications: state.applications,
          },
          roadmap: getCareerMilestones(state.goal),
          learning: courses.map(c => ({ title: c.title, lessons: c.lessons })),
          note: "All job and opportunity listings in this demo are illustrative, not real live openings. Progress is stored only in the browser.",
        }),
      });
      setMessages([...next, { role: "assistant", content: r.text }]);
    } catch (e) {
      setMessages(messages);
      setInput(text);
      setError(
        e instanceof Error
          ? e.message
          : "Orbit is taking a moment. Please try again."
      );
    }
  };
  return (
    <div className="agent-page page-enter">
      <div className="page-heading">
        <div className="eyebrow">YOUR JOURNEY, CONNECTED</div>
        <h1>A little guidance goes a long way.</h1>
        <p className="page-subtitle">
          Meet Orbit. Your thinking partner for everything that comes next.
        </p>
      </div>
      <div className="chat-layout">
        <section className="panel chat-panel">
          <div className="chat-header">
            <div className="ai-symbol">
              <Sparkles size={22} />
            </div>
            <div>
              <h3>
                Orbit <span className="badge">AI CAREER GUIDE</span>
              </h3>
              <span className="muted">
                A fresh perspective, grounded in your journey.
              </span>
            </div>
            <button
              className="icon-button"
              title="New conversation"
              disabled={mutation.isPending}
              onClick={() => {
                setMessages([]);
                setError("");
              }}
            >
              <Trash2 size={17} />
            </button>
          </div>
          <div className="chat-messages" aria-live="polite">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <div className="orbit-welcome-symbol">
                  <Sparkles size={32} />
                </div>
                <h2>Hey {state.name.split(" ")[0]}, what’s on your mind?</h2>
                <p>
                  You don’t have to figure it all out alone. Ask a big question,
                  <br />
                  or let’s just find your next small step.
                </p>
                <div className="chat-suggestions">
                  {[
                    "What should I focus on this week?",
                    "How do I become a " + state.goal + "?",
                    "Suggest a project for my skills",
                    "Help me prepare for an interview",
                  ].map(s => (
                    <button key={s} onClick={() => send(s)}>
                      {s}
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((m, i) => (
                <div className={`chat-message ${m.role}`} key={i}>
                  <div
                    className={
                      m.role === "assistant"
                        ? "message-avatar ai"
                        : "message-avatar"
                    }
                  >
                    {m.role === "assistant" ? (
                      <Sparkles size={17} />
                    ) : (
                      state.name.slice(0, 1)
                    )}
                  </div>
                  <div className="message-content">
                    <strong>
                      {m.role === "assistant"
                        ? "Orbit"
                        : state.name.split(" ")[0]}
                    </strong>
                    <Streamdown>{m.content}</Streamdown>
                  </div>
                </div>
              ))
            )}
            {mutation.isPending && (
              <div className="thinking">
                <Loader2 className="spin" size={16} /> Connecting the dots for
                you…
              </div>
            )}
            {error && (
              <div className="error-message" role="alert">
                {error} Your message is ready to retry below.
              </div>
            )}
          </div>
          <form
            className="chat-compose"
            onSubmit={e => {
              e.preventDefault();
              send();
            }}
          >
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask anything about your career journey…"
              rows={2}
              maxLength={6000}
              onKeyDown={e => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button
              className="send-button"
              type="submit"
              disabled={!input.trim() || mutation.isPending}
              aria-label="Send message"
            >
              {mutation.isPending ? (
                <Loader2 size={19} className="spin" />
              ) : (
                <ArrowRight size={20} />
              )}
            </button>
          </form>
          <p className="chat-disclaimer">
            AI can make mistakes. Use Orbit as a guide, not a guarantee. No live
            web search.
          </p>
        </section>
        <aside className="agent-context panel">
          <span className="eyebrow">THE CONTEXT THAT MATTERS</span>
          <h3>A guide that gets you.</h3>
          <p>
            Orbit connects the dots across your CareerOS, so advice starts with
            your story.
          </p>
          <div className="context-item">
            <Compass size={18} />
            <div>
              <span>Your north star</span>
              <strong>{state.goal}</strong>
            </div>
          </div>
          <div className="context-item">
            <Map size={18} />
            <div>
              <span>Your progress</span>
              <strong>{state.completed.length} of 4 milestones</strong>
            </div>
          </div>
          <div className="context-item">
            <CodeIcon />
            <div>
              <span>Your toolkit</span>
              <strong>{state.skills.slice(0, 4).join(", ")}</strong>
            </div>
          </div>
          <div className="context-item">
            <FolderGit2 size={18} />
            <div>
              <span>Your work</span>
              <strong>{state.projects.length} projects in motion</strong>
            </div>
          </div>
          <div className="privacy-note">
            <ShieldCheck size={18} />
            <p>
              Your progress lives in this browser. Your context is shared with
              AI only when you send a message.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
function CodeIcon() {
  return <BookOpen size={18} />;
}
