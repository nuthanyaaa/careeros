import { Link } from "wouter";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Compass,
  Check,
  ChevronRight,
  Code2,
  BookOpen,
  Briefcase,
  FolderGit2,
  Flame,
  Clock3,
  Play,
  Target,
  Plus,
  Atom,
  PenTool,
  Terminal,
  Circle,
  Sun,
} from "lucide-react";
import {
  courses,
  milestones,
  opportunities,
  jobs,
  useCareer,
  getCareerMilestones,
  getRecommendedCourses,
} from "@/lib/career";

export function CourseArt({ type }: { type: string }) {
  return (
    <div className={`course-art ${type}`}>
      <div className="art-orbit one" />
      <div className="art-orbit two" />
      {type === "violet" ? (
        <div className="art-glass">
          <Atom size={62} strokeWidth={1.3} />
          <span>const future = build();</span>
        </div>
      ) : type === "peach" ? (
        <div className="art-design">
          <span className="design-tile">
            <PenTool size={34} />
          </span>
          <span className="design-tile second">Aa</span>
          <div className="design-dot" />
        </div>
      ) : (
        <div className="art-terminal">
          <div className="terminal-dots">● ● ●</div>
          <code>
            <span>def</span> your_future():
            <br />
            &nbsp; return <i>possibilities</i>
            <br />
            <b>▌</b>
          </code>
        </div>
      )}
    </div>
  );
}
export default function Home() {
  const { state, update } = useCareer();
  const journey = getCareerMilestones(state.goal);
  const percent = Math.round(
    (state.completed.length / milestones.length) * 100
  );
  const next = milestones.find(m => !state.completed.includes(m.id));
  const taskList = [
    {
      id: "lesson",
      title: "Finish your next React lesson",
      subtitle: "Learn something new · 20 min",
      href: "/learn",
    },
    {
      id: "project",
      title: "Give your portfolio a little love",
      subtitle: "Build your story · 30 min",
      href: "/projects",
    },
    {
      id: "explore",
      title: "Find your next opportunity",
      subtitle: "Take a look around · 10 min",
      href: "/opportunities",
    },
  ];
  return (
    <div className="dashboard page-enter">
      <div className="greeting-row">
        <div>
          <div className="eyebrow greeting-eyebrow">
            <Sun size={14} /> A LITTLE PROGRESS, EVERY DAY
          </div>
          <h1>
            Good to see you, {state.name.split(" ")[0]}{" "}
            <span className="wave">✦</span>
          </h1>
          <p className="page-subtitle">
            Your future isn’t a destination. It’s what you do next.
          </p>
        </div>
        <Link href="/roadmap" className="btn-secondary small-button">
          <Target size={15} /> My career goal <ChevronRight size={14} />
        </Link>
      </div>
      <div className="welcome-grid">
        <section className="welcome-card">
          <div className="welcome-copy">
            <span className="hero-pill">
              <span /> YOUR JOURNEY, YOUR PACE
            </span>
            <h2>
              Big dreams.
              <br />
              Small, powerful steps.
            </h2>
            <p>
              You don’t need to have it all figured out.
              <br />
              Let’s turn your potential into a plan.
            </p>
            <Link href="/roadmap" className="btn-primary">
              Explore my roadmap <ArrowRight size={16} />
            </Link>
          </div>
          <div className="journey-art" aria-hidden="true">
            <div className="orbit-ring ring-a" />
            <div className="orbit-ring ring-b" />
            <div className="orbit-ring ring-c" />
            <div className="journey-spark spark-a">✦</div>
            <div className="journey-spark spark-b">✧</div>
            <div className="orbit-tag tag-a">
              <Compass size={17} />
              <span>Discover your path</span>
            </div>
            <div className="orbit-tag tag-b">
              <Code2 size={17} />
              <span>Build your skills</span>
            </div>
            <div className="orbit-tag tag-c">
              <Briefcase size={16} />
              <span>Find your moment</span>
            </div>
            <div className="orbit-core">
              <div>
                <Sparkles size={33} strokeWidth={1.3} />
              </div>
            </div>
            <span className="art-dot dot-a" />
            <span className="art-dot dot-b" />
          </div>
        </section>
        <section className="orbit-card">
          <div className="orbit-card-heading">
            <div className="ai-symbol">
              <Sparkles size={20} />
            </div>
            <span className="online-indicator">
              <i /> Here for you
            </span>
          </div>
          <h3>
            A little clarity.
            <br />A lot of possibility.
          </h3>
          <p>
            I’m Orbit, your AI career guide. Let’s connect where you are with
            where you want to go.
          </p>
          <Link href="/agent" className="orbit-ask">
            What should I focus on next? <ArrowUpRight size={15} />
          </Link>
          <div className="orbit-caption">
            Personalized to you. Always moving forward.
          </div>
        </section>
      </div>
      <div className="stats-grid">
        <Link href="/roadmap" className="stat-card">
          <div className="stat-icon violet">
            <Compass size={20} />
          </div>
          <div>
            <span>Career readiness</span>
            <div className="stat-value">
              {Math.min(100, 35 + state.completed.length * 10)}
              <small>%</small>
              <span className="stat-change">↗ On your way</span>
            </div>
          </div>
        </Link>
        <Link href="/learn" className="stat-card">
          <div className="stat-icon peach">
            <BookOpen size={20} />
          </div>
          <div>
            <span>Skills in your toolkit</span>
            <div className="stat-value">
              {state.skills.length.toString().padStart(2, "0")}
              <span className="stat-note">and growing</span>
            </div>
          </div>
        </Link>
        <Link href="/projects" className="stat-card">
          <div className="stat-icon mint">
            <FolderGit2 size={20} />
          </div>
          <div>
            <span>Projects you’re building</span>
            <div className="stat-value">
              {state.projects.length.toString().padStart(2, "0")}
              <span className="stat-note">ideas into impact</span>
            </div>
          </div>
        </Link>
        <Link href="/jobs" className="stat-card">
          <div className="stat-icon blue">
            <Briefcase size={20} />
          </div>
          <div>
            <span>Roles you’ve saved</span>
            <div className="stat-value">
              {jobs
                .filter(job => state.saved.includes(job.id))
                .length.toString()
                .padStart(2, "0")}
              <span className="stat-note">your next chapter</span>
            </div>
          </div>
        </Link>
      </div>
      <div className="middle-grid">
        <section className="panel roadmap-panel">
          <div className="section-header">
            <div>
              <div className="eyebrow">THE BIG PICTURE</div>
              <h2 className="section-title">
                Your path to {state.goal.toLowerCase()}
              </h2>
            </div>
            <Link href="/roadmap" className="text-link">
              View roadmap <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="roadmap-steps">
            {journey.map((m, i) => {
              const done = state.completed.includes(m.id),
                active = m.id === next?.id;
              return (
                <Link
                  key={m.id}
                  href="/roadmap"
                  className={`roadmap-step ${done ? "done" : ""} ${active ? "active" : ""}`}
                >
                  <div className="step-top">
                    <span className="step-circle">
                      {done ? <Check size={15} /> : i + 1}
                    </span>
                    <span className="step-line" />
                  </div>
                  <span className="step-week">{m.week}</span>
                  <h4>{m.title}</h4>
                  <p>{m.subtitle}</p>
                  <span className={`step-status ${active ? "badge" : ""}`}>
                    {done ? "Completed" : active ? "You are here" : "Up next"}
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="roadmap-footer">
            <span>
              <span className="mini-dot" />
              {percent}% of your roadmap complete
            </span>
            <span>One step closer. Keep going.</span>
          </div>
          <div className="progress-track">
            <div style={{ width: `${percent}%` }} />
          </div>
        </section>
        <section className="panel focus-panel">
          <div className="section-header">
            <h2 className="section-title">A little focus today</h2>
            <span className="focus-count">{state.tasks.length}/3</span>
          </div>
          <p className="muted">Small wins add up to big things.</p>
          <div className="today-tasks">
            {taskList.map(t => (
              <div
                className={`today-task ${state.tasks.includes(t.id) ? "task-done" : ""}`}
                key={t.id}
              >
                <button
                  aria-label={`Mark ${t.title} ${state.tasks.includes(t.id) ? "incomplete" : "complete"}`}
                  className="task-check"
                  onClick={() =>
                    update({
                      tasks: state.tasks.includes(t.id)
                        ? state.tasks.filter(x => x !== t.id)
                        : [...state.tasks, t.id],
                    })
                  }
                >
                  {state.tasks.includes(t.id) && <Check size={12} />}
                </button>
                <Link href={t.href}>
                  <strong>{t.title}</strong>
                  <span>{t.subtitle}</span>
                </Link>
              </div>
            ))}
          </div>
          <div className="focus-tip">
            <Flame size={16} /> Showing up is a skill. You’ve got this.
          </div>
        </section>
      </div>
      <section className="learning-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Keep your curiosity going</h2>
            <p className="section-description">
              A few things worth learning, picked for your journey.
            </p>
          </div>
          <Link href="/learn" className="text-link">
            Explore learning <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="learning-grid">
          {getRecommendedCourses(state.goal)
            .slice(0, 3)
            .map(c => (
              <Link
                className="course-card"
                href={`/learn?course=${c.id}`}
                key={c.id}
              >
                <CourseArt type={c.color} />
                <div className="course-content">
                  <div className="course-meta">
                    <span>{c.provider}</span>
                    <span>
                      <Clock3 size={11} />
                      {c.duration}
                    </span>
                  </div>
                  <h3>{c.title}</h3>
                  <div className="course-bottom">
                    <span className={`course-category ${c.color}`}>
                      {c.category}
                    </span>
                    <span className="round-arrow">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                  {(state.courseProgress[c.id] || 0) > 0 && (
                    <div className="course-progress">
                      <div className="progress-track">
                        <div
                          style={{
                            width: `${((state.courseProgress[c.id] || 0) / c.lessons) * 100}%`,
                          }}
                        />
                      </div>
                      <span>
                        {state.courseProgress[c.id]} of {c.lessons} lessons
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
        </div>
      </section>
      <section className="opportunities-section">
        <div className="section-header">
          <div>
            <h2 className="section-title">Go where the possibilities are</h2>
            <p className="section-description">
              Build experience. Meet your people. Try something new.
            </p>
          </div>
          <Link href="/opportunities" className="text-link">
            All opportunities <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="opportunity-preview-grid">
          {opportunities.slice(0, 2).map(o => (
            <Link
              href="/opportunities"
              className="opportunity-preview"
              key={o.id}
            >
              <span className={`company-logo ${o.color}`}>{o.initial}</span>
              <div>
                <span className="eyebrow">{o.type} · SAMPLE</span>
                <h3>{o.title}</h3>
                <p>
                  {o.company} <span>·</span> {o.location}
                </p>
              </div>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>
      <footer className="dashboard-footer">
        <span>Built around you. Built for what’s next.</span>
        <span>
          CareerOS <span className="footer-star">✦</span> Your future, in
          motion.
        </span>
      </footer>
    </div>
  );
}
