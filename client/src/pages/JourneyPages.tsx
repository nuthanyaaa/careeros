import React, {
  useMemo,
  useEffect,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, useSearch } from "wouter";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  Flag,
  FolderKanban,
  GraduationCap,
  Layers3,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  X,
} from "lucide-react";
import {
  courses,
  getRecommendedCourses,
  jobs,
  milestones,
  opportunities,
  useCareer,
  type Project,
} from "@/lib/career";

const ink = "#252336";
const muted = "#85818f";
const purple = "#8870ca";
const lavender = "#f4f0fc";
const row: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  flexWrap: "wrap",
};
const between: CSSProperties = { ...row, justifyContent: "space-between" };
const stack: CSSProperties = { display: "grid", gap: 24, minWidth: 0 };
const box: CSSProperties = {
  border: "1px solid #eae9ee",
  borderRadius: 14,
  background: "#fff",
  padding: 24,
  minWidth: 0,
};
const grid: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 285px), 1fr))",
  gap: 20,
};
const subtle: CSSProperties = { color: muted, fontSize: 13, lineHeight: 1.7 };
const inputStyle: CSSProperties = {
  width: "100%",
  minWidth: 0,
  border: "1px solid #eae9ee",
  borderRadius: 9,
  padding: "11px 13px",
  background: "#fff",
  color: ink,
  font: "inherit",
  fontSize: 13,
};
const tones: Record<string, { background: string; color: string }> = {
  violet: { background: "#f1ebfc", color: "#9474c4" },
  peach: { background: "#fff0e8", color: "#c88e6e" },
  mint: { background: "#eaf5ef", color: "#6a9c82" },
  blue: { background: "#ecf1fd", color: "#7996cb" },
};

function PageTitle({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div
      className="page-heading"
      style={{ ...between, alignItems: "flex-end", marginBottom: 0 }}
    >
      <div>
        <p className="eyebrow" style={{ marginBottom: 8 }}>
          {eyebrow}
        </p>
        <h1>{title}</h1>
        <p className="page-subtitle" style={{ marginTop: 8, maxWidth: 660 }}>
          {subtitle}
        </p>
      </div>
      {action}
    </div>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div style={{ ...row, gap: 7 }}>
      {items.map(item => (
        <span
          className="chip"
          key={item}
          style={{
            fontSize: 11,
            padding: "5px 9px",
            borderRadius: 6,
            background: "#f7f6f9",
            color: "#777282",
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
function Progress({ value, label }: { value: number; label: string }) {
  const bounded = Math.max(0, Math.min(100, value));
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(bounded)}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{
        height: 6,
        width: "100%",
        borderRadius: 10,
        overflow: "hidden",
        background: "#f0edf5",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${bounded}%`,
          borderRadius: 10,
          background: "#a28ad5",
          transition: "width 250ms ease",
        }}
      />
    </div>
  );
}
function Empty({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div
      className="empty-state"
      style={{ ...box, textAlign: "center", padding: "48px 24px" }}
    >
      <Search size={24} color="#b7abc9" style={{ margin: "0 auto 14px" }} />
      <h3 className="section-title">{title}</h3>
      <p style={{ ...subtle, margin: "10px 0 18px" }}>{children}</p>
      {action}
    </div>
  );
}
function SearchField({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <label style={{ position: "relative", flex: "1 1 230px", maxWidth: 430 }}>
      <Search
        size={16}
        aria-hidden
        style={{ position: "absolute", left: 13, top: 13, color: "#a29ba9" }}
      />
      <input
        className="field"
        type="search"
        aria-label={label}
        value={value}
        onChange={event => onChange(event.target.value)}
        placeholder={placeholder}
        style={{ ...inputStyle, paddingLeft: 39 }}
      />
    </label>
  );
}
function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label style={{ minWidth: 155, flex: "0 1 auto" }}>
      <span className="sr-only">{label}</span>
      <select
        className="field"
        aria-label={label}
        value={value}
        onChange={event => onChange(event.target.value)}
        style={inputStyle}
      >
        {options.map(option => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
function SaveButton({
  saved,
  onClick,
  title,
}: {
  saved: boolean;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      className="btn-secondary"
      aria-label={`${saved ? "Unsave" : "Save"} ${title}`}
      aria-pressed={saved}
      onClick={onClick}
      style={{ padding: 9, color: saved ? purple : "#9b94a6" }}
    >
      <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
function Lettermark({ letter, color }: { letter: string; color: string }) {
  return (
    <div
      aria-hidden
      style={{
        ...tones[color],
        width: 46,
        height: 46,
        borderRadius: 12,
        display: "grid",
        placeItems: "center",
        fontSize: 21,
        fontWeight: 650,
        flexShrink: 0,
      }}
    >
      {letter}
    </div>
  );
}
function DemoNotice({ kind }: { kind: "opportunities" | "jobs" }) {
  return (
    <div
      style={{
        ...row,
        gap: 8,
        ...subtle,
        padding: "12px 16px",
        background: "#f8f6fc",
        border: "1px solid #eee9f6",
        borderRadius: 10,
      }}
    >
      <Compass size={15} color={purple} />
      <span>
        Demo {kind} · illustrative listings, not live openings
        {kind === "jobs" ? ". Tracking only — no application is sent." : "."}
      </span>
    </div>
  );
}

const discoverySteps = [
  {
    label: "Your interests",
    title: "What sparks your curiosity?",
    subtitle: "Choose the things you could happily spend more time exploring.",
    options: [
      "Technology",
      "Design & creativity",
      "Data & patterns",
      "People & business",
      "Problem solving",
      "Writing & storytelling",
    ],
    multiple: true,
  },
  {
    label: "Your strengths",
    title: "What comes naturally to you?",
    subtitle:
      "There are no perfect answers. Pick the strengths you see in yourself.",
    options: [
      "Logical thinking",
      "Visual thinking",
      "Research & analysis",
      "Communication",
      "Organizing & planning",
      "Building things",
    ],
    multiple: true,
  },
  {
    label: "Your preferences",
    title: "How do you like to make an impact?",
    subtitle: "Choose the kind of work you would most like to try.",
    options: [
      "Build useful products",
      "Make experiences better",
      "Find insights in data",
      "Bring people & ideas together",
    ],
    multiple: false,
  },
];
const careerOptions = [
  {
    title: "Full-Stack Developer",
    description:
      "Turn ideas into useful products, from the interface to what happens behind the scenes.",
    skills: ["JavaScript", "React", "Problem solving"],
    keywords: [
      "Technology",
      "Problem solving",
      "Logical thinking",
      "Building things",
      "Build useful products",
    ],
  },
  {
    title: "UX / Product Designer",
    description:
      "Understand people, explore ideas, and shape digital experiences that feel intuitive.",
    skills: ["Research", "Figma", "Prototyping"],
    keywords: [
      "Design & creativity",
      "Visual thinking",
      "Research & analysis",
      "Make experiences better",
      "Writing & storytelling",
    ],
  },
  {
    title: "Data Analyst",
    description:
      "Ask thoughtful questions and turn complex information into clear, useful decisions.",
    skills: ["Python", "SQL", "Data visualization"],
    keywords: [
      "Data & patterns",
      "Logical thinking",
      "Research & analysis",
      "Find insights in data",
      "Problem solving",
    ],
  },
  {
    title: "Product Manager",
    description:
      "Connect people and ideas to decide what to build and help teams move forward.",
    skills: ["Communication", "Strategy", "Research"],
    keywords: [
      "People & business",
      "Communication",
      "Organizing & planning",
      "Bring people & ideas together",
      "Writing & storytelling",
    ],
  },
];

export function DiscoverPage() {
  const { state, update } = useCareer();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[][]>(
    state.discoveryAnswers?.length === 3
      ? state.discoveryAnswers
      : [
          state.interests.filter(interest =>
            discoverySteps[0].options.includes(interest)
          ),
          [],
          [],
        ]
  );
  const [showResults, setShowResults] = useState(state.discoveryDone);
  const [chosen, setChosen] = useState("");
  const question = discoverySteps[step];
  const recommendations = useMemo(() => {
    const allAnswers = answers.flat();
    return careerOptions
      .map(option => ({
        ...option,
        score: option.keywords.reduce(
          (total, keyword) => total + (allAnswers.includes(keyword) ? 1 : 0),
          0
        ),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [answers]);
  const selectAnswer = (option: string) =>
    setAnswers(previous =>
      previous.map((values, index) =>
        index !== step
          ? values
          : question.multiple
            ? values.includes(option)
              ? values.filter(value => value !== option)
              : [...values, option]
            : [option]
      )
    );
  const finish = () => {
    update({
      interests: answers[0],
      discoveryAnswers: answers,
      discoveryDone: true,
    });
    setShowResults(true);
  };
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="FIND YOUR DIRECTION"
        title="A little self-discovery. A lot of possibility."
        subtitle="You don’t have to have it all figured out. Let’s find a direction that feels like you."
      />
      {!showResults ? (
        <section
          className="panel"
          style={{
            ...box,
            padding: "clamp(22px, 4vw, 46px)",
            maxWidth: 900,
            width: "100%",
            margin: "0 auto",
          }}
        >
          <div style={{ ...row, gap: 8, marginBottom: 32 }}>
            {discoverySteps.map((item, index) => (
              <div
                key={item.label}
                style={{
                  ...row,
                  gap: 8,
                  flex: "1 1 140px",
                  color: index === step ? purple : muted,
                  fontSize: 12,
                }}
              >
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: index <= step ? lavender : "#f8f7f9",
                  }}
                >
                  {index < step ? <Check size={13} /> : index + 1}
                </span>
                {item.label}
              </div>
            ))}
          </div>
          <div
            style={{
              width: 44,
              height: 44,
              background: lavender,
              color: purple,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              marginBottom: 20,
            }}
          >
            <Sparkles size={22} />
          </div>
          <p className="eyebrow" style={{ color: purple }}>
            STEP {step + 1} OF 3
          </p>
          <h2
            className="section-title"
            style={{ fontSize: 25, margin: "10px 0" }}
          >
            {question.title}
          </h2>
          <p style={{ ...subtle, marginBottom: 25 }}>
            {question.subtitle}{" "}
            {question.multiple ? "Choose as many as you like." : "Choose one."}
          </p>
          <div
            style={{
              ...grid,
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 240px), 1fr))",
              gap: 12,
            }}
          >
            {question.options.map(option => {
              const selected = answers[step].includes(option);
              return (
                <button
                  type="button"
                  key={option}
                  aria-pressed={selected}
                  onClick={() => selectAnswer(option)}
                  style={{
                    ...between,
                    border: `1px solid ${selected ? "#b6a0dc" : "#eae9ee"}`,
                    borderRadius: 10,
                    background: selected ? "#f8f5fd" : "#fff",
                    color: selected ? "#6f54a2" : ink,
                    padding: "18px 17px",
                    textAlign: "left",
                    fontSize: 14,
                    cursor: "pointer",
                  }}
                >
                  {option}
                  <span
                    style={{
                      width: 19,
                      height: 19,
                      borderRadius: question.multiple ? 5 : "50%",
                      border: `1px solid ${selected ? "#a38bcf" : "#e2dfea"}`,
                      background: selected ? "#a38bcf" : "#fff",
                      color: "#fff",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {selected && <Check size={13} />}
                  </span>
                </button>
              );
            })}
          </div>
          <div
            style={{
              ...between,
              borderTop: "1px solid #f0edf4",
              marginTop: 32,
              paddingTop: 24,
            }}
          >
            <span style={subtle}>
              {answers[step].length
                ? `${answers[step].length} selected`
                : "A small step toward your next chapter"}
            </span>
            <div style={row}>
              {step > 0 && (
                <button
                  className="btn-secondary"
                  onClick={() => setStep(step - 1)}
                >
                  <ArrowLeft size={15} /> Back
                </button>
              )}
              <button
                className="btn-primary"
                disabled={!answers[step].length}
                onClick={() => (step === 2 ? finish() : setStep(step + 1))}
              >
                {step === 2 ? "Find my direction" : "Continue"}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section
            className="panel"
            style={{ ...box, ...between, background: "#fbf9ff" }}
          >
            <div style={row}>
              <div
                style={{
                  color: purple,
                  padding: 13,
                  background: lavender,
                  borderRadius: 12,
                }}
              >
                <Compass size={24} />
              </div>
              <div>
                <h2 className="section-title">A few paths worth exploring</h2>
                <p style={{ ...subtle, marginTop: 5 }}>
                  Based on your interests
                  {answers[1].length ? ", strengths, and work preferences" : ""}
                  . A starting point, not a label.
                </p>
              </div>
            </div>
            <button
              className="btn-secondary"
              onClick={() => {
                setStep(0);
                setShowResults(false);
                setChosen("");
              }}
            >
              <Pencil size={14} /> Retake discovery
            </button>
          </section>
          <div className="page-grid" style={grid}>
            {recommendations.map((career, index) => (
              <article
                className="card"
                key={career.title}
                style={{
                  ...box,
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                  borderColor:
                    state.goal === career.title ? "#c6b5e6" : "#eae9ee",
                }}
              >
                <div style={between}>
                  <span
                    className="badge"
                    style={{
                      fontSize: 10,
                      letterSpacing: ".07em",
                      color: purple,
                    }}
                  >
                    {index === 0
                      ? "A THOUGHTFUL START"
                      : "ALSO WORTH EXPLORING"}
                  </span>
                  {state.goal === career.title && (
                    <CheckCircle2 size={17} color={purple} />
                  )}
                </div>
                <div style={{ color: purple }}>
                  <Target size={27} />
                </div>
                <h3 className="section-title" style={{ fontSize: 19 }}>
                  {career.title}
                </h3>
                <p style={{ ...subtle, flex: 1 }}>{career.description}</p>
                <Tags items={career.skills} />
                <button
                  className={
                    state.goal === career.title
                      ? "btn-secondary"
                      : "btn-primary"
                  }
                  onClick={() => {
                    update({
                      goal: career.title,
                      interests: answers[0],
                      discoveryAnswers: answers,
                      discoveryDone: true,
                    });
                    setChosen(career.title);
                  }}
                >
                  {state.goal === career.title ? (
                    <>
                      <Check size={15} /> Your current goal
                    </>
                  ) : (
                    <>
                      Make this my goal
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </article>
            ))}
          </div>
          <div role="status" style={{ ...between, padding: "6px 0" }}>
            <p style={subtle}>
              {chosen
                ? `Your goal is now ${chosen}. Your roadmap is ready.`
                : `Your current goal: ${state.goal}. You can change direction whenever you like.`}
            </p>
            <Link href="/roadmap" className="btn-secondary">
              Explore my roadmap <ArrowRight size={15} />
            </Link>
          </div>
        </>
      )}
      <p style={{ ...subtle, textAlign: "center", fontSize: 12 }}>
        Your career is a journey, not a single decision. There’s room to
        explore.
      </p>
    </div>
  );
}

function roadmapContent(goal: string) {
  if (/design|ux/i.test(goal))
    return [
      [
        "Understand people & problems",
        "Design principles, user research & accessibility",
        ["Research", "Empathy", "Accessibility"],
      ],
      [
        "Turn insights into ideas",
        "Wireframes, interaction design & prototypes",
        ["Figma", "Wireframes", "Prototyping"],
      ],
      [
        "Tell a story with a case study",
        "Research, test & refine a real experience",
        ["User testing", "Case studies", "Iteration"],
      ],
      [
        "Get opportunity-ready",
        "Portfolio, design critiques & interview prep",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ];
  if (/data|analyst|ai/i.test(goal))
    return [
      [
        "Get comfortable with data",
        "Spreadsheets, statistics & asking useful questions",
        ["Spreadsheets", "Statistics", "Critical thinking"],
      ],
      [
        "Build your analysis toolkit",
        "Python, SQL & data cleaning",
        ["Python", "SQL", "Pandas"],
      ],
      [
        "Find a story in real data",
        "An end-to-end analysis & clear visualizations",
        ["Data cleaning", "Visualization", "Storytelling"],
      ],
      [
        "Get opportunity-ready",
        "Portfolio, business cases & interview prep",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ];
  if (/product manager|business|management/i.test(goal))
    return [
      [
        "Understand product thinking",
        "Customer problems, market research & outcomes",
        ["Research", "Strategy", "Empathy"],
      ],
      [
        "Learn to prioritize",
        "Product discovery, metrics & clear requirements",
        ["Prioritization", "Metrics", "Communication"],
      ],
      [
        "Create a product case study",
        "Define a problem, propose a solution & validate it",
        ["Roadmapping", "Validation", "Storytelling"],
      ],
      [
        "Get opportunity-ready",
        "Case interviews, portfolio & networking",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ];
  return milestones.map(milestone => [
    milestone.title,
    milestone.subtitle,
    milestone.skills,
  ]);
}
export function RoadmapPage() {
  const { state, update } = useCareer();
  const completeCount = milestones.filter(milestone =>
    state.completed.includes(milestone.id)
  ).length;
  const content = roadmapContent(state.goal);
  const nextIndex = milestones.findIndex(
    milestone => !state.completed.includes(milestone.id)
  );
  const toggle = (id: string) =>
    update({
      completed: state.completed.includes(id)
        ? state.completed.filter(value => value !== id)
        : [...state.completed, id],
    });
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="YOUR NORTH STAR"
        title="Big ambitions. Small, steady steps."
        subtitle="A little clarity for what comes next. Build your skills at a pace that works for you."
        action={
          <Link href="/discover" className="btn-secondary">
            <Compass size={15} /> Explore careers
          </Link>
        }
      />
      <section
        className="panel"
        style={{
          ...box,
          background: "#fcfaff",
          display: "flex",
          gap: 28,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div style={{ flex: "1 1 300px" }}>
          <p className="eyebrow" style={{ color: purple }}>
            WORKING TOWARD
          </p>
          <h2
            className="section-title"
            style={{ fontSize: 25, margin: "10px 0" }}
          >
            {state.goal || "Your next chapter"}
          </h2>
          <p style={subtle}>
            An adaptable 8-week starter path. The timing is a guide, not a
            deadline.
          </p>
        </div>
        <div style={{ flex: "1 1 240px", maxWidth: 360 }}>
          <div style={{ ...between, marginBottom: 12 }}>
            <span style={{ fontSize: 13, color: ink }}>
              Your journey so far
            </span>
            <strong style={{ fontSize: 13, color: purple }}>
              {Math.round((completeCount / milestones.length) * 100)}%
            </strong>
          </div>
          <Progress
            value={(completeCount / milestones.length) * 100}
            label="Roadmap completion"
          />
          <p style={{ ...subtle, marginTop: 11 }}>
            {completeCount} of {milestones.length} milestones complete
          </p>
        </div>
      </section>
      <div style={{ ...between, margin: "4px 0" }}>
        <h2 className="section-title">Your learning milestones</h2>
        <span style={subtle}>Check off a milestone when you feel ready</span>
      </div>
      <div style={{ display: "grid", gap: 16 }}>
        {milestones.map((milestone, index) => {
          const done = state.completed.includes(milestone.id);
          const current = index === nextIndex;
          return (
            <article
              className="panel"
              key={milestone.id}
              style={{
                ...box,
                borderColor: current ? "#cfc0e9" : "#eae9ee",
                background: done ? "#fdfcfe" : "#fff",
                display: "flex",
                flexWrap: "wrap",
                gap: 22,
                alignItems: "flex-start",
              }}
            >
              <button
                type="button"
                onClick={() => toggle(milestone.id)}
                aria-pressed={done}
                aria-label={`${done ? "Mark incomplete" : "Complete"}: ${content[index][0]}`}
                style={{
                  flexShrink: 0,
                  width: 42,
                  height: 42,
                  border: `1px solid ${done ? "#9f88cd" : "#e7e1f0"}`,
                  borderRadius: "50%",
                  background: done ? "#a28bd0" : "#f8f5fc",
                  color: done ? "#fff" : "#a48dca",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  fontSize: 14,
                  marginTop: 4,
                }}
              >
                {done ? (
                  <Check size={19} />
                ) : (
                  String(index + 1).padStart(2, "0")
                )}
              </button>
              <div style={{ flex: "1 1 300px" }}>
                <div style={{ ...row, gap: 12 }}>
                  <span
                    className="eyebrow"
                    style={{ color: muted, fontSize: 10 }}
                  >
                    {milestone.week}
                  </span>
                  {current && (
                    <span
                      className="badge"
                      style={{
                        color: purple,
                        background: lavender,
                        padding: "3px 8px",
                        fontSize: 10,
                      }}
                    >
                      UP NEXT
                    </span>
                  )}
                  {done && (
                    <span
                      className="badge"
                      style={{ color: "#739781", fontSize: 11 }}
                    >
                      Completed
                    </span>
                  )}
                </div>
                <h3
                  className="section-title"
                  style={{ fontSize: 18, margin: "10px 0 6px" }}
                >
                  {content[index][0] as string}
                </h3>
                <p style={{ ...subtle, marginBottom: 15 }}>
                  {content[index][1] as string}
                </p>
                <Tags items={content[index][2] as string[]} />
              </div>
              <div style={{ ...row, alignSelf: "center" }}>
                <button
                  className="btn-secondary"
                  onClick={() => toggle(milestone.id)}
                >
                  {done ? "Mark incomplete" : "Mark complete"}
                </button>
                <Link
                  href={
                    index === 2
                      ? "/projects"
                      : index === 3
                        ? "/opportunities"
                        : "/learn"
                  }
                  className="btn-secondary"
                  aria-label={`Explore resources for ${content[index][0]}`}
                >
                  {index === 2
                    ? "My projects"
                    : index === 3
                      ? "Explore opportunities"
                      : "Find resources"}
                  <ChevronRight size={14} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <section style={{ ...between, padding: "10px 0" }}>
        <p style={subtle}>
          {completeCount === milestones.length
            ? "Every milestone is complete. Take a moment to celebrate what you’ve built."
            : "Progress isn’t always linear. You can revisit any milestone, anytime."}
        </p>
        <Link href="/identity" style={{ ...row, color: purple, fontSize: 13 }}>
          Build your identity <ArrowRight size={15} />
        </Link>
      </section>
    </div>
  );
}

const lessonNames: Record<string, string[]> = {
  react: [
    "The component mindset",
    "Your first component",
    "JSX essentials",
    "Props & composition",
    "Rendering lists",
    "Conditional rendering",
    "State & events",
    "Forms in React",
    "Effects & data fetching",
    "Sharing state",
    "Accessible interfaces",
    "Build a small app",
  ],
  design: [
    "What is user experience?",
    "Human-centered design",
    "Understanding a brief",
    "Research questions",
    "User interviews",
    "Finding patterns",
    "Personas & needs",
    "User journeys",
    "Sketching ideas",
    "Wireframes",
    "Visual hierarchy",
    "Design systems",
    "Interactive prototypes",
    "Usability testing",
    "Iterating on feedback",
    "Present your case study",
  ],
  python: [
    "Getting started",
    "Variables & expressions",
    "Functions",
    "Booleans & conditions",
    "Lists",
    "Loops",
    "Strings",
    "Dictionaries",
    "Working with libraries",
    "A small data project",
  ],
  git: [
    "Why version control?",
    "Create a repository",
    "Your first commit",
    "Branches",
    "Pull requests",
    "Collaborate with confidence",
  ],
};
export function LearnPage() {
  const { state, update } = useCareer();
  const [category, setCategory] = useState("All resources");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const courseId = new URLSearchParams(window.location.search).get("course");
    return courses.some(course => course.id === courseId) ? courseId : null;
  });
  const queryString = useSearch();
  useEffect(() => {
    const requested = new URLSearchParams(queryString).get("course");
    if (requested && courses.some(course => course.id === requested)) {
      setExpanded(requested);
      setCategory("All resources");
      setSearch("");
    }
  }, [queryString]);
  const categories = [
    "All resources",
    ...Array.from(new Set(courses.map(course => course.category))),
  ];
  const filtered = getRecommendedCourses(state.goal).filter(
    course =>
      (category === "All resources" || category === course.category) &&
      `${course.title} ${course.provider} ${course.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())
  );
  const doneLessons = courses.reduce(
    (count, course) =>
      count +
      Math.min(
        course.lessons,
        Math.max(0, state.courseProgress[course.id] || 0)
      ),
    0
  );
  const markLesson = (id: string, lessons: number) =>
    update({
      courseProgress: {
        ...state.courseProgress,
        [id]: Math.min(lessons, (state.courseProgress[id] || 0) + 1),
      },
    });
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="MAKE ROOM TO GROW"
        title="A little learning, every day."
        subtitle="Thoughtful resources to help you build skills that matter. Start with curiosity. Keep going with confidence."
        action={
          <Link href="/roadmap" className="btn-secondary">
            <Flag size={15} /> My roadmap
          </Link>
        }
      />
      <section
        className="panel"
        style={{ ...box, ...between, background: "#fbf9ff" }}
      >
        <div style={row}>
          <BookOpen size={26} color={purple} />
          <div>
            <h2 className="section-title">Your next chapter starts here</h2>
            <p style={{ ...subtle, marginTop: 5 }}>
              {doneLessons} lessons checked off · learning toward {state.goal}
              <br />
              Study checklists are personal plans; provider links open the full
              resource. Durations are estimates.
            </p>
          </div>
        </div>
        <span
          className="badge"
          style={{ background: lavender, color: purple, padding: "8px 12px" }}
        >
          At your own pace
        </span>
      </section>
      <div style={between}>
        <div style={{ ...row, gap: 8 }}>
          {categories.map(item => (
            <button
              key={item}
              className="chip"
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
              style={{
                border: `1px solid ${item === category ? "#cabbdf" : "#eae9ee"}`,
                borderRadius: 8,
                padding: "9px 13px",
                background: item === category ? lavender : "#fff",
                color: item === category ? purple : "#85808c",
                fontSize: 12,
                cursor: "pointer",
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Find your next skill…"
          label="Search courses"
        />
      </div>
      <div style={between}>
        <h2 className="section-title">A resource for your next step</h2>
        <span style={subtle}>
          {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
        </span>
      </div>
      {filtered.length ? (
        <div className="page-grid" style={{ ...grid, alignItems: "start" }}>
          {filtered.map(course => {
            const progress = Math.min(
              course.lessons,
              Math.max(0, state.courseProgress[course.id] || 0)
            );
            const open = expanded === course.id;
            return (
              <article
                className="card"
                key={course.id}
                style={{ ...box, padding: 0, overflow: "hidden" }}
              >
                <div
                  style={{
                    ...tones[course.color],
                    padding: "28px 24px",
                    height: 122,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontSize: 10,
                        letterSpacing: ".16em",
                        opacity: 0.8,
                        marginBottom: 8,
                      }}
                    >
                      A NEW WAY TO THINK
                    </p>
                    <span
                      style={{
                        fontSize: 25,
                        fontWeight: 600,
                        letterSpacing: ".06em",
                      }}
                    >
                      {course.label}
                    </span>
                  </div>
                  {course.category === "Design" ? (
                    <Layers3 size={36} strokeWidth={1.2} />
                  ) : course.category === "Data & AI" ? (
                    <Sparkles size={36} strokeWidth={1.2} />
                  ) : (
                    <Code2 size={38} strokeWidth={1.2} />
                  )}
                </div>
                <div style={{ padding: 24, display: "grid", gap: 16 }}>
                  <div style={between}>
                    <span
                      className="badge"
                      style={{ fontSize: 10, color: purple }}
                    >
                      {course.category}
                    </span>
                    <span
                      style={{ ...row, gap: 4, fontSize: 11, color: muted }}
                    >
                      <Clock3 size={12} />
                      {course.duration}
                    </span>
                  </div>
                  <h3
                    className="section-title"
                    style={{ fontSize: 18, lineHeight: 1.45, minHeight: 50 }}
                  >
                    {course.title}
                  </h3>
                  <p style={subtle}>{course.provider}</p>
                  <div>
                    <div
                      style={{
                        ...between,
                        marginBottom: 8,
                        fontSize: 11,
                        color: muted,
                      }}
                    >
                      <span>
                        {progress} of {course.lessons} lessons
                      </span>
                      <span>
                        {Math.round((progress / course.lessons) * 100)}%
                      </span>
                    </div>
                    <Progress
                      value={(progress / course.lessons) * 100}
                      label={`${course.title} progress`}
                    />
                  </div>
                  <button
                    className="btn-secondary"
                    aria-expanded={open}
                    aria-controls={`course-${course.id}`}
                    onClick={() => setExpanded(open ? null : course.id)}
                  >
                    {open
                      ? "Close learning plan"
                      : progress === course.lessons
                        ? "Review learning plan"
                        : progress
                          ? "Continue learning"
                          : "Explore resource"}
                    <ChevronDown
                      size={14}
                      style={{ transform: open ? "rotate(180deg)" : undefined }}
                    />
                  </button>
                  {open && (
                    <div
                      id={`course-${course.id}`}
                      style={{
                        borderTop: "1px solid #eeeaf3",
                        paddingTop: 17,
                        display: "grid",
                        gap: 15,
                      }}
                    >
                      <p style={subtle}>
                        A suggested self-study checklist, not the provider’s
                        official syllabus. Open the resource, learn a concept,
                        then check it off here.
                      </p>
                      <a
                        href={course.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                      >
                        Open {course.provider.split(" · ").pop()}
                        <ExternalLink size={14} />
                      </a>
                      <p style={{ ...subtle, fontSize: 11 }}>
                        Provider accounts or fees may apply. Progress below is
                        self-reported in CareerOS.
                      </p>
                      <ol
                        style={{
                          display: "grid",
                          gap: 9,
                          padding: 0,
                          margin: 0,
                          listStyle: "none",
                        }}
                      >
                        {lessonNames[course.id].map((lesson, index) => (
                          <li
                            key={lesson}
                            style={{
                              display: "flex",
                              gap: 9,
                              alignItems: "center",
                              fontSize: 12,
                              color: index < progress ? "#96909f" : ink,
                            }}
                          >
                            <span
                              style={{
                                display: "grid",
                                placeItems: "center",
                                width: 20,
                                height: 20,
                                borderRadius: "50%",
                                background:
                                  index < progress ? "#edf5ef" : "#f6f3fa",
                                color: index < progress ? "#78a087" : purple,
                                flexShrink: 0,
                              }}
                            >
                              {index < progress ? (
                                <Check size={11} />
                              ) : (
                                index + 1
                              )}
                            </span>
                            {lesson}
                          </li>
                        ))}
                      </ol>
                      <button
                        className="btn-secondary"
                        disabled={progress === course.lessons}
                        onClick={() => markLesson(course.id, course.lessons)}
                      >
                        <CheckCircle2 size={15} />
                        {progress === course.lessons
                          ? "All lessons complete"
                          : `Complete lesson ${progress + 1}`}
                      </button>
                      {progress > 0 && (
                        <button
                          className="btn-secondary"
                          onClick={() =>
                            update({
                              courseProgress: {
                                ...state.courseProgress,
                                [course.id]: Math.max(0, progress - 1),
                              },
                            })
                          }
                        >
                          Undo last completion
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          title="A little more exploring?"
          action={
            <button
              className="btn-secondary"
              onClick={() => {
                setCategory("All resources");
                setSearch("");
              }}
            >
              Clear filters
            </button>
          }
        >
          Try another skill or choose a different category.
        </Empty>
      )}
      <p style={{ ...subtle, fontSize: 12 }}>
        Resource time estimates and the suggested lesson checklist are learning
        guides, not certificates or verified course completion.
      </p>
    </div>
  );
}

function safeProjectUrl(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
export function ProjectsPage() {
  const { state, update } = useCareer();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState<Project["status"]>("In progress");
  const [filter, setFilter] = useState("All projects");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const reset = () => {
    setTitle("");
    setDescription("");
    setTags("");
    setUrl("");
    setStatus("In progress");
    setError("");
    setEditing(null);
  };
  const submitProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Give your project a title before saving.");
      return;
    }
    if (url.trim() && !safeProjectUrl(url.trim())) {
      setError("Use a full project URL beginning with https:// or http://.");
      return;
    }
    const project: Project = {
      id:
        editing ||
        `project-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
      title: title.trim(),
      description: description.trim(),
      skills: Array.from(
        new Set(
          tags
            .split(",")
            .map(tag => tag.trim())
            .filter(Boolean)
        )
      ).slice(0, 12),
      status,
      url: url.trim() ? safeProjectUrl(url.trim())! : undefined,
    };
    update({
      projects: editing
        ? state.projects.map(item => (item.id === editing ? project : item))
        : [project, ...state.projects],
    });
    setNotice(
      editing
        ? "Project updated in your showcase."
        : "Your new project is in your showcase."
    );
    setFilter("All projects");
    setShowForm(false);
    reset();
  };
  const edit = (project: Project) => {
    setEditing(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setTags(project.skills.join(", "));
    setUrl(project.url || "");
    setStatus(project.status);
    setError("");
    setShowForm(true);
  };
  const filtered = state.projects.filter(
    project => filter === "All projects" || project.status === filter
  );
  const completed = state.projects.filter(
    project => project.status === "Completed"
  ).length;
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="TURN LEARNING INTO SOMETHING REAL"
        title="Made by you. Built for what’s next."
        subtitle="A home for your ideas, experiments, and the work you’re proud to put your name on."
        action={
          <button
            className="btn-primary"
            onClick={() => {
              reset();
              setShowForm(true);
            }}
          >
            <Plus size={16} /> Add a project
          </button>
        }
      />
      <div className="page-grid" style={{ ...grid, gap: 16 }}>
        {[
          {
            value: state.projects.length,
            title: "Ideas brought to life",
            icon: FolderKanban,
          },
          {
            value: state.projects.length - completed,
            title: "Works in progress",
            icon: Code2,
          },
          { value: completed, title: "Ready for your portfolio", icon: Trophy },
        ].map(item => (
          <div className="panel" key={item.title} style={{ ...box, ...row }}>
            <span
              style={{
                padding: 12,
                background: lavender,
                color: purple,
                borderRadius: 11,
              }}
            >
              <item.icon size={21} />
            </span>
            <div>
              <strong style={{ fontSize: 24, fontWeight: 550 }}>
                {item.value}
              </strong>
              <p style={subtle}>{item.title}</p>
            </div>
          </div>
        ))}
      </div>
      {showForm && (
        <form
          onSubmit={submitProject}
          className="panel"
          style={{ ...box, display: "grid", gap: 19 }}
        >
          <div style={between}>
            <h2 className="section-title">
              {editing
                ? "Give your project an update"
                : "Every project starts with an idea"}
            </h2>
            <button
              type="button"
              className="btn-secondary"
              aria-label="Close project form"
              onClick={() => {
                setShowForm(false);
                reset();
              }}
            >
              <X size={16} />
            </button>
          </div>
          <div style={grid}>
            <label style={{ display: "grid", gap: 8, fontSize: 12 }}>
              Project title <span style={{ color: muted }}>Required</span>
              <input
                className="field"
                required
                maxLength={100}
                value={title}
                onChange={event => setTitle(event.target.value)}
                placeholder="Something you’re excited to build"
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 8, fontSize: 12 }}>
              Project link{" "}
              <span style={{ color: muted }}>
                Optional · website or repository
              </span>
              <input
                className="field"
                type="url"
                value={url}
                onChange={event => setUrl(event.target.value)}
                placeholder="https://github.com/you/project"
                style={inputStyle}
              />
            </label>
          </div>
          <label style={{ display: "grid", gap: 8, fontSize: 12 }}>
            What are you building?
            <textarea
              className="field"
              value={description}
              maxLength={1500}
              onChange={event => setDescription(event.target.value)}
              rows={3}
              placeholder="The idea, the problem, and a little about your process…"
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </label>
          <div style={grid}>
            <label style={{ display: "grid", gap: 8, fontSize: 12 }}>
              Skills & tags
              <input
                className="field"
                value={tags}
                onChange={event => setTags(event.target.value)}
                placeholder="React, Design, APIs (separate with commas)"
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 8, fontSize: 12 }}>
              Project status
              <select
                className="field"
                value={status}
                onChange={event =>
                  setStatus(event.target.value as Project["status"])
                }
                style={inputStyle}
              >
                <option>In progress</option>
                <option>Completed</option>
              </select>
            </label>
          </div>
          {error && (
            <p role="alert" style={{ fontSize: 13, color: "#a14e61" }}>
              {error}
            </p>
          )}
          <div style={{ ...row, justifyContent: "flex-end" }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setShowForm(false);
                reset();
              }}
            >
              Cancel
            </button>
            <button className="btn-primary" type="submit">
              <Check size={15} />
              {editing ? "Save changes" : "Add to my showcase"}
            </button>
          </div>
        </form>
      )}
      {notice && (
        <p role="status" style={{ ...subtle, color: "#728e7d" }}>
          {notice}
        </p>
      )}
      <div style={between}>
        <h2 className="section-title">Your project showcase</h2>
        <SelectField
          label="Filter projects by status"
          value={filter}
          onChange={setFilter}
          options={["All projects", "In progress", "Completed"]}
        />
      </div>
      {filtered.length ? (
        <div className="page-grid" style={grid}>
          {filtered.map((project, index) => (
            <article
              className="card"
              key={project.id}
              style={{
                ...box,
                display: "flex",
                flexDirection: "column",
                gap: 17,
              }}
            >
              <div style={between}>
                <div
                  style={{
                    ...tones[index % 2 ? "mint" : "violet"],
                    width: 43,
                    height: 43,
                    borderRadius: 11,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Code2 size={22} />
                </div>
                <span
                  className="badge"
                  style={{
                    color: project.status === "Completed" ? "#739781" : purple,
                    fontSize: 11,
                  }}
                >
                  {project.status === "Completed"
                    ? "● Completed"
                    : "◌ In progress"}
                </span>
              </div>
              <h3
                className="section-title"
                style={{ fontSize: 20, overflowWrap: "anywhere" }}
              >
                {project.title}
              </h3>
              <p
                style={{
                  ...subtle,
                  flex: 1,
                  whiteSpace: "pre-line",
                  overflowWrap: "anywhere",
                }}
              >
                {project.description ||
                  "A new idea taking shape. Add a description to tell its story."}
              </p>
              <Tags items={project.skills} />
              <div
                style={{
                  ...row,
                  gap: 8,
                  paddingTop: 15,
                  borderTop: "1px solid #f0edf4",
                }}
              >
                <button
                  className="btn-secondary"
                  onClick={() =>
                    update({
                      projects: state.projects.map(item =>
                        item.id === project.id
                          ? {
                              ...item,
                              status:
                                item.status === "Completed"
                                  ? "In progress"
                                  : "Completed",
                            }
                          : item
                      ),
                    })
                  }
                >
                  {project.status === "Completed" ? (
                    "Reopen project"
                  ) : (
                    <>
                      <Check size={14} />
                      Mark complete
                    </>
                  )}
                </button>
                <button
                  className="btn-secondary"
                  aria-label={`Edit ${project.title}`}
                  onClick={() => edit(project)}
                >
                  <Pencil size={14} />
                  Edit
                </button>
                {project.url && safeProjectUrl(project.url) && (
                  <a
                    href={safeProjectUrl(project.url)!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    View project
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty
          title={
            filter === "All projects"
              ? "Your next great idea belongs here"
              : "Nothing here just yet"
          }
          action={
            <button
              className="btn-primary"
              onClick={() => {
                reset();
                setShowForm(true);
              }}
            >
              <Plus size={15} />
              Add a project
            </button>
          }
        >
          {filter === "All projects"
            ? "Start small. A useful tool, a thoughtful case study, or an experiment is a great beginning."
            : "Change the filter or keep building. Your progress will show up here."}
        </Empty>
      )}
      <div style={{ ...between, padding: "8px 0" }}>
        <p style={subtle}>
          Your projects are part of your story. Find them on your identity page,
          too.
        </p>
        <Link href="/identity" style={{ ...row, color: purple, fontSize: 13 }}>
          View my identity
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

export function OpportunitiesPage() {
  const { state, toggleSaved } = useCareer();
  const [type, setType] = useState("All types");
  const [location, setLocation] = useState("All locations");
  const [search, setSearch] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = opportunities.filter(
    item =>
      (type === "All types" || item.type === type) &&
      (location === "All locations" || item.location === location) &&
      (!savedOnly || state.saved.includes(item.id)) &&
      `${item.title} ${item.company} ${item.tags.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())
  );
  const reset = () => {
    setType("All types");
    setLocation("All locations");
    setSearch("");
    setSavedOnly(false);
  };
  const savedCount = opportunities.filter(item =>
    state.saved.includes(item.id)
  ).length;
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="PUT YOURSELF OUT THERE"
        title="Small chances. New possibilities."
        subtitle="Explore ways to learn by doing, meet your people, and put your skills to work."
        action={
          <Link href="/jobs" className="btn-secondary">
            <BriefcaseBusiness size={15} /> Explore jobs
          </Link>
        }
      />
      <DemoNotice kind="opportunities" />
      <div style={between}>
        <div style={row}>
          <button
            className={savedOnly ? "btn-secondary" : "btn-primary"}
            aria-pressed={!savedOnly}
            onClick={() => setSavedOnly(false)}
          >
            Explore all
          </button>
          <button
            className={savedOnly ? "btn-primary" : "btn-secondary"}
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly(true)}
          >
            <Bookmark size={14} />
            Saved ({savedCount})
          </button>
        </div>
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Search opportunities…"
          label="Search opportunities"
        />
      </div>
      <div style={between}>
        <div style={row}>
          <SelectField
            label="Opportunity type"
            value={type}
            onChange={setType}
            options={[
              "All types",
              ...Array.from(new Set(opportunities.map(item => item.type))),
            ]}
          />
          <SelectField
            label="Opportunity location"
            value={location}
            onChange={setLocation}
            options={[
              "All locations",
              ...Array.from(new Set(opportunities.map(item => item.location))),
            ]}
          />
        </div>
        <span style={subtle}>
          {filtered.length}{" "}
          {filtered.length === 1 ? "possibility" : "possibilities"} to explore
        </span>
      </div>
      {filtered.length ? (
        <div className="page-grid" style={{ ...grid, alignItems: "start" }}>
          {filtered.map(item => {
            const open = selected === item.id;
            return (
              <article
                className="card"
                key={item.id}
                style={{ ...box, display: "grid", gap: 17 }}
              >
                <div style={between}>
                  <Lettermark letter={item.initial} color={item.color} />
                  <SaveButton
                    saved={state.saved.includes(item.id)}
                    title={item.title}
                    onClick={() => toggleSaved(item.id)}
                  />
                </div>
                <span
                  className="badge"
                  style={{
                    color: purple,
                    fontSize: 10,
                    letterSpacing: ".04em",
                  }}
                >
                  {item.type.toUpperCase()} · DEMO
                </span>
                <div>
                  <h2
                    className="section-title"
                    style={{ fontSize: 19, marginBottom: 8 }}
                  >
                    {item.title}
                  </h2>
                  <p style={subtle}>{item.company}</p>
                </div>
                <div style={{ ...row, gap: 16, ...subtle, fontSize: 12 }}>
                  <span style={{ ...row, gap: 5 }}>
                    <MapPin size={13} />
                    {item.location}
                  </span>
                  <span style={{ ...row, gap: 5 }}>
                    <Clock3 size={13} />
                    {item.deadline}
                  </span>
                </div>
                <Tags items={item.tags} />
                <button
                  className="btn-secondary"
                  onClick={() => setSelected(open ? null : item.id)}
                  aria-expanded={open}
                  aria-controls={`opportunity-${item.id}`}
                >
                  {open ? "Close details" : "Take a closer look"}
                  <ChevronDown
                    size={14}
                    style={{ transform: open ? "rotate(180deg)" : undefined }}
                  />
                </button>
                {open && (
                  <section
                    id={`opportunity-${item.id}`}
                    style={{
                      borderTop: "1px solid #eeeaf3",
                      paddingTop: 18,
                      display: "grid",
                      gap: 16,
                    }}
                  >
                    <h3 className="section-title" style={{ fontSize: 14 }}>
                      The idea
                    </h3>
                    <p style={subtle}>{item.description}</p>
                    <h3 className="section-title" style={{ fontSize: 14 }}>
                      Make it your next small step
                    </h3>
                    <p style={subtle}>
                      This is an illustrative opportunity, not an open
                      registration. Use the brief as inspiration for a practice
                      project, or save it for later.
                    </p>
                    <Link href="/projects" className="btn-primary">
                      <Plus size={14} />
                      Plan a project
                    </Link>
                    <Link
                      href="/learn"
                      style={{ ...row, fontSize: 12, color: purple }}
                    >
                      Build the skills first
                      <ArrowRight size={14} />
                    </Link>
                  </section>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          title={
            savedOnly
              ? "Make a little room for possibility"
              : "No opportunities match just yet"
          }
          action={
            <button className="btn-secondary" onClick={reset}>
              Explore all opportunities
            </button>
          }
        >
          {savedOnly
            ? "Save an opportunity with the bookmark button, or clear your filters to see more."
            : "Try another type, location, or search term."}
        </Empty>
      )}
      <section
        className="panel"
        style={{ ...box, ...between, background: "#fcfbfe" }}
      >
        <div style={row}>
          <GraduationCap size={24} color={purple} />
          <div>
            <h3 className="section-title">
              Every experience adds to your story.
            </h3>
            <p style={{ ...subtle, marginTop: 5 }}>
              Keep your skills and project showcase ready for the real thing.
            </p>
          </div>
        </div>
        <Link href="/identity" className="btn-secondary">
          Update my identity
          <ArrowRight size={14} />
        </Link>
      </section>
    </div>
  );
}

const applicationStatuses = ["Interested", "Applied", "Interview", "Offer"];
export function JobsPage() {
  const { state, update, toggleSaved } = useCareer();
  const [type, setType] = useState("All roles");
  const [location, setLocation] = useState("All locations");
  const [search, setSearch] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [status, setStatus] = useState("All statuses");
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = jobs.filter(
    job =>
      (type === "All roles" || job.type === type) &&
      (location === "All locations" || job.location === location) &&
      (!savedOnly || state.saved.includes(job.id)) &&
      (status === "All statuses" ||
        (status === "Not tracked"
          ? !state.applications[job.id]
          : state.applications[job.id] === status)) &&
      `${job.title} ${job.company} ${job.skills.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase().trim())
  );
  const tracked = jobs.filter(job => state.applications[job.id]);
  const setApplicationStatus = (id: string, next: string) => {
    const applications = { ...state.applications };
    if (next === "Not tracked") delete applications[id];
    else applications[id] = next;
    update({ applications });
  };
  const reset = () => {
    setType("All roles");
    setLocation("All locations");
    setSearch("");
    setSavedOnly(false);
    setStatus("All statuses");
  };
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="YOUR NEXT CHAPTER"
        title="Good work starts with a good fit."
        subtitle="Explore roles, keep a thoughtful shortlist, and organize the next steps in your journey."
        action={
          <Link href="/identity" className="btn-secondary">
            <UserRound size={15} /> Get my profile ready
          </Link>
        }
      />
      <DemoNotice kind="jobs" />
      <section className="panel" style={{ ...box, background: "#fcfaff" }}>
        <div style={{ ...between, marginBottom: 20 }}>
          <div>
            <h2 className="section-title">Your application notebook</h2>
            <p style={{ ...subtle, marginTop: 5 }}>
              {tracked.length} demo {tracked.length === 1 ? "role" : "roles"}{" "}
              tracked · private to this browser
            </p>
          </div>
          <button
            className="btn-secondary"
            onClick={() => setStatus("All statuses")}
          >
            Show every status
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 14,
          }}
        >
          {applicationStatuses.map(item => (
            <button
              key={item}
              onClick={() => setStatus(status === item ? "All statuses" : item)}
              aria-pressed={status === item}
              style={{
                textAlign: "left",
                padding: "15px 17px",
                border: `1px solid ${status === item ? "#c5b4e2" : "#eeeaf4"}`,
                borderRadius: 10,
                background: status === item ? "#f1ebfa" : "#fff",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontSize: 24,
                  color: purple,
                  marginBottom: 5,
                }}
              >
                {
                  tracked.filter(job => state.applications[job.id] === item)
                    .length
                }
              </span>
              <span style={subtle}>{item}</span>
            </button>
          ))}
        </div>
      </section>
      <div style={between}>
        <div style={row}>
          <button
            className={savedOnly ? "btn-secondary" : "btn-primary"}
            aria-pressed={!savedOnly}
            onClick={() => setSavedOnly(false)}
          >
            Explore roles
          </button>
          <button
            className={savedOnly ? "btn-primary" : "btn-secondary"}
            aria-pressed={savedOnly}
            onClick={() => setSavedOnly(true)}
          >
            <Bookmark size={14} />
            Saved ({jobs.filter(job => state.saved.includes(job.id)).length})
          </button>
        </div>
        <SearchField
          value={search}
          onChange={setSearch}
          placeholder="Search roles, companies, skills…"
          label="Search jobs"
        />
      </div>
      <div style={between}>
        <div style={row}>
          <SelectField
            label="Job type"
            value={type}
            onChange={setType}
            options={[
              "All roles",
              ...Array.from(new Set(jobs.map(job => job.type))),
            ]}
          />
          <SelectField
            label="Job location"
            value={location}
            onChange={setLocation}
            options={[
              "All locations",
              ...Array.from(new Set(jobs.map(job => job.location))),
            ]}
          />
          <SelectField
            label="Application status"
            value={status}
            onChange={setStatus}
            options={["All statuses", "Not tracked", ...applicationStatuses]}
          />
        </div>
        <span style={subtle}>
          {filtered.length} demo {filtered.length === 1 ? "role" : "roles"}
        </span>
      </div>
      {filtered.length ? (
        <div style={{ display: "grid", gap: 16 }}>
          {filtered.map(job => {
            const open = selected === job.id;
            const applicationStatus = state.applications[job.id];
            const matchingSkills = job.skills.filter(skill =>
              state.skills.some(
                owned => owned.toLowerCase() === skill.toLowerCase()
              )
            );
            return (
              <article
                className="card"
                key={job.id}
                style={{ ...box, display: "grid", gap: 18 }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 17,
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <Lettermark letter={job.initial} color={job.color} />
                  <div style={{ flex: "1 1 240px" }}>
                    <div style={row}>
                      <h2 className="section-title" style={{ fontSize: 19 }}>
                        {job.title}
                      </h2>
                      <span
                        className="badge"
                        style={{ fontSize: 9, color: muted }}
                      >
                        DEMO ROLE
                      </span>
                    </div>
                    <p style={{ ...subtle, marginTop: 5 }}>{job.company}</p>
                    <div
                      style={{
                        ...row,
                        gap: 18,
                        marginTop: 11,
                        fontSize: 12,
                        color: muted,
                      }}
                    >
                      <span style={{ ...row, gap: 5 }}>
                        <MapPin size={13} />
                        {job.location}
                      </span>
                      <span>{job.type}</span>
                      <span>{job.salary}</span>
                    </div>
                  </div>
                  <SaveButton
                    saved={state.saved.includes(job.id)}
                    title={job.title}
                    onClick={() => toggleSaved(job.id)}
                  />
                </div>
                <div style={between}>
                  <Tags items={job.skills} />
                  <span
                    style={{
                      fontSize: 11,
                      color: matchingSkills.length ? "#7a9b86" : muted,
                    }}
                  >
                    {matchingSkills.length} of {job.skills.length} skills on
                    your profile
                  </span>
                </div>
                <div
                  style={{
                    ...between,
                    borderTop: "1px solid #f0edf4",
                    paddingTop: 17,
                  }}
                >
                  <div style={row}>
                    <button
                      className="btn-secondary"
                      onClick={() => setSelected(open ? null : job.id)}
                      aria-expanded={open}
                      aria-controls={`job-${job.id}`}
                    >
                      {open ? "Close role details" : "View role details"}
                      <ChevronDown
                        size={14}
                        style={{
                          transform: open ? "rotate(180deg)" : undefined,
                        }}
                      />
                    </button>
                    {!applicationStatus && (
                      <button
                        className="btn-primary"
                        onClick={() =>
                          setApplicationStatus(job.id, "Interested")
                        }
                      >
                        <Plus size={14} />
                        Track interest
                      </button>
                    )}
                  </div>
                  {applicationStatus && (
                    <label
                      style={{ ...row, gap: 8, fontSize: 11, color: muted }}
                    >
                      My status
                      <select
                        className="field"
                        aria-label={`Application status for ${job.title}`}
                        value={applicationStatus}
                        onChange={event =>
                          setApplicationStatus(job.id, event.target.value)
                        }
                        style={{ ...inputStyle, width: "auto" }}
                      >
                        <option>Not tracked</option>
                        {applicationStatuses.map(item => (
                          <option key={item}>{item}</option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
                {open && (
                  <section
                    id={`job-${job.id}`}
                    style={{
                      padding: 20,
                      borderRadius: 10,
                      background: "#faf9fc",
                      display: "grid",
                      gap: 15,
                    }}
                  >
                    <h3 className="section-title" style={{ fontSize: 14 }}>
                      About this illustrative role
                    </h3>
                    <p style={subtle}>{job.description}</p>
                    <p style={subtle}>
                      Practice-ready skills: {job.skills.join(", ")}.
                      Compensation and company information are fictional sample
                      data, not a current offer or hiring claim.
                    </p>
                    <div style={row}>
                      <Link href="/learn" className="btn-secondary">
                        <BookOpen size={14} />
                        Build my skills
                      </Link>
                      <Link href="/identity" className="btn-secondary">
                        <Eye size={14} />
                        Review my profile
                      </Link>
                    </div>
                    <p style={{ ...subtle, fontSize: 11 }}>
                      Status changes only update your local notebook. CareerOS
                      does not contact this company, submit your profile, or
                      send an application.
                    </p>
                  </section>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          title={
            savedOnly
              ? "Your shortlist has room to grow"
              : "No roles in this view"
          }
          action={
            <button className="btn-secondary" onClick={reset}>
              Clear all filters
            </button>
          }
        >
          {savedOnly
            ? "Bookmark a demo role, or clear filters to see your saved roles."
            : "Try another skill, location, role type, or application status."}
        </Empty>
      )}
    </div>
  );
}

function ProfilePreview() {
  const { state } = useCareer();
  const initials = state.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0])
    .join("")
    .toUpperCase();
  return (
    <div
      className="panel"
      style={{
        ...box,
        padding: "clamp(24px, 4vw, 42px)",
        display: "grid",
        gap: 28,
      }}
    >
      <div style={{ ...row, gap: 22 }}>
        <div
          style={{
            width: 76,
            height: 76,
            borderRadius: 22,
            background: lavender,
            display: "grid",
            placeItems: "center",
            color: purple,
            fontSize: 27,
            flexShrink: 0,
          }}
        >
          {initials || <UserRound size={28} />}
        </div>
        <div style={{ flex: "1 1 240px" }}>
          <p className="eyebrow" style={{ color: purple, marginBottom: 6 }}>
            A WORK IN PROGRESS, IN THE BEST WAY
          </p>
          <h2
            style={{
              fontSize: 28,
              color: ink,
              fontWeight: 550,
              overflowWrap: "anywhere",
            }}
          >
            {state.name}
          </h2>
          <p style={{ fontSize: 15, color: "#777080", marginTop: 7 }}>
            {state.headline}
          </p>
          <p style={{ ...subtle, ...row, gap: 6, marginTop: 8 }}>
            <GraduationCap size={14} />
            {state.college || "Education is still being added"}
          </p>
        </div>
      </div>
      <section>
        <h3 className="section-title" style={{ marginBottom: 12 }}>
          A little about me
        </h3>
        <p
          style={{
            ...subtle,
            whiteSpace: "pre-line",
            overflowWrap: "anywhere",
          }}
        >
          {state.bio ||
            "Your story is still taking shape. Add a bio to share a little about yourself."}
        </p>
      </section>
      <section style={{ padding: 20, borderRadius: 12, background: "#faf7ff" }}>
        <p className="eyebrow" style={{ color: purple, marginBottom: 8 }}>
          MY NORTH STAR
        </p>
        <p style={{ color: ink, fontSize: 17 }}>
          {state.goal || "Exploring my direction"}
        </p>
      </section>
      <section>
        <h3 className="section-title" style={{ marginBottom: 13 }}>
          Skills I’m building
        </h3>
        {state.skills.length ? (
          <Tags items={state.skills} />
        ) : (
          <p style={subtle}>A fresh start. Add the skills you’re exploring.</p>
        )}
      </section>
      <section>
        <div style={{ ...between, marginBottom: 16 }}>
          <h3 className="section-title">A few things I’ve made</h3>
          <Link
            href="/projects"
            style={{ ...row, color: purple, fontSize: 12 }}
          >
            Project showcase
            <ArrowRight size={14} />
          </Link>
        </div>
        <div style={grid}>
          {state.projects.map(project => (
            <div
              className="card"
              key={project.id}
              style={{ ...box, padding: 18 }}
            >
              <p style={{ color: purple, fontSize: 10, marginBottom: 8 }}>
                {project.status.toUpperCase()}
              </p>
              <h4 style={{ fontSize: 15, fontWeight: 550, marginBottom: 10 }}>
                {project.title}
              </h4>
              <p
                style={{
                  ...subtle,
                  marginBottom: 12,
                  overflowWrap: "anywhere",
                }}
              >
                {project.description}
              </p>
              <Tags items={project.skills} />
              {project.url && safeProjectUrl(project.url) && (
                <a
                  href={safeProjectUrl(project.url)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...row, fontSize: 12, color: purple, marginTop: 14 }}
                >
                  Explore project
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          ))}
        </div>
        {!state.projects.length && (
          <p style={subtle}>New ideas are on the way.</p>
        )}
      </section>
      <p
        style={{
          ...subtle,
          fontSize: 11,
          borderTop: "1px solid #efebf4",
          paddingTop: 18,
        }}
      >
        Local profile preview · your profile is saved in this browser, not
        published publicly.
      </p>
    </div>
  );
}

export function IdentityPage() {
  const { state, update } = useCareer();
  const [draft, setDraft] = useState({
    name: state.name,
    headline: state.headline,
    bio: state.bio,
    college: state.college,
    skills: state.skills.join(", "),
    goal: state.goal,
  });
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const isDirty =
    draft.name !== state.name ||
    draft.headline !== state.headline ||
    draft.bio !== state.bio ||
    draft.college !== state.college ||
    draft.goal !== state.goal ||
    draft.skills !== state.skills.join(", ");
  const change = (key: keyof typeof draft, value: string) => {
    setDraft(previous => ({ ...previous, [key]: value }));
    setMessage("");
  };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.name.trim()) {
      setError("Please add a name for your profile.");
      return;
    }
    const skills = Array.from(
      new Set(
        draft.skills
          .split(",")
          .map(skill => skill.trim())
          .filter(Boolean)
      )
    ).slice(0, 25);
    const next = {
      name: draft.name.trim(),
      headline: draft.headline.trim(),
      bio: draft.bio.trim(),
      college: draft.college.trim(),
      goal: draft.goal.trim(),
      skills,
    };
    update(next);
    setDraft({ ...next, skills: skills.join(", ") });
    setError("");
    setMessage("Your identity has been saved in this browser.");
  };
  const downloadResume = () => {
    const content = [
      state.name,
      state.headline,
      "",
      "PROFILE",
      state.bio || "—",
      "",
      "EDUCATION",
      state.college || "—",
      "",
      "CAREER GOAL",
      state.goal || "Exploring",
      "",
      "SKILLS",
      state.skills.join(" · ") || "—",
      "",
      "PROJECTS",
      ...state.projects.flatMap(project => [
        project.title,
        project.description,
        `Status: ${project.status}`,
        `Skills: ${project.skills.join(", ") || "—"}`,
        ...(project.url && safeProjectUrl(project.url)
          ? [safeProjectUrl(project.url)!]
          : []),
        "",
      ]),
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = `${
      state.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || "my"
    }-resume.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
    setMessage(
      "Your plain-text resume download is ready. It uses your saved profile."
    );
  };
  return (
    <div style={stack}>
      <PageTitle
        eyebrow="MORE THAN A RESUME"
        title="Your story, taking shape."
        subtitle="Bring your skills, ambitions, and a little personality together. This is your corner of CareerOS."
        action={
          <div style={row}>
            <button
              className="btn-secondary"
              onClick={() => setPreview(!preview)}
            >
              {preview ? <Pencil size={15} /> : <Eye size={15} />}
              {preview ? "Edit my identity" : "Preview profile"}
            </button>
            <button className="btn-primary" onClick={downloadResume}>
              <ArrowDownToLine size={15} />
              Download resume
            </button>
          </div>
        }
      />
      {message && (
        <p
          role="status"
          style={{
            ...subtle,
            padding: "12px 16px",
            color: "#6e937c",
            background: "#f3f8f5",
            borderRadius: 9,
          }}
        >
          {message}
        </p>
      )}
      {preview ? (
        <>
          <div style={{ ...between, ...subtle }}>
            <span>
              Previewing your saved profile. This is a local preview, not a
              public link.
            </span>
            {isDirty && (
              <span style={{ color: purple }}>
                You have unsaved edits. Return to edit to save them.
              </span>
            )}
          </div>
          <ProfilePreview />
        </>
      ) : (
        <div
          style={{
            display: "flex",
            gap: 24,
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          <form
            onSubmit={save}
            className="panel"
            style={{ ...box, display: "grid", gap: 23, flex: "3 1 480px" }}
          >
            <div>
              <h2 className="section-title">The person behind the potential</h2>
              <p style={{ ...subtle, marginTop: 6 }}>
                A few honest details can tell a meaningful story.
              </p>
            </div>
            <div style={grid}>
              <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
                Your name
                <input
                  className="field"
                  required
                  maxLength={100}
                  value={draft.name}
                  onChange={event => change("name", event.target.value)}
                  autoComplete="name"
                  style={inputStyle}
                />
              </label>
              <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
                Headline
                <input
                  className="field"
                  maxLength={150}
                  value={draft.headline}
                  onChange={event => change("headline", event.target.value)}
                  placeholder="Curious learner. Thoughtful builder."
                  style={inputStyle}
                />
              </label>
            </div>
            <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
              A little about you
              <textarea
                className="field"
                maxLength={2000}
                value={draft.bio}
                onChange={event => change("bio", event.target.value)}
                rows={5}
                placeholder="What you care about, what you’re learning, and where you want to go…"
                style={{ ...inputStyle, resize: "vertical" }}
              />
              <span style={{ ...subtle, fontSize: 11 }}>
                Your voice is your advantage. Keep it real.
              </span>
            </label>
            <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
              College & education
              <input
                className="field"
                maxLength={200}
                value={draft.college}
                onChange={event => change("college", event.target.value)}
                placeholder="Your college, course, or learning background"
                autoComplete="organization"
                style={inputStyle}
              />
            </label>
            <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
              Skills you bring
              <input
                className="field"
                maxLength={500}
                value={draft.skills}
                onChange={event => change("skills", event.target.value)}
                placeholder="JavaScript, Research, Communication"
                style={inputStyle}
              />
              <span style={{ ...subtle, fontSize: 11 }}>
                Separate skills with commas · up to 25 skills
              </span>
            </label>
            <label style={{ display: "grid", gap: 9, fontSize: 12 }}>
              The direction you’re exploring
              <input
                className="field"
                maxLength={120}
                list="career-goals"
                value={draft.goal}
                onChange={event => change("goal", event.target.value)}
                placeholder="Your career goal"
                style={inputStyle}
              />
              <datalist id="career-goals">
                {careerOptions.map(option => (
                  <option value={option.title} key={option.title} />
                ))}
              </datalist>
            </label>
            {error && (
              <p role="alert" style={{ color: "#ad6471", fontSize: 12 }}>
                {error}
              </p>
            )}
            <div
              style={{
                ...between,
                borderTop: "1px solid #eeeaf3",
                paddingTop: 22,
              }}
            >
              <span style={{ ...subtle, fontSize: 11 }}>
                {isDirty
                  ? "You have unsaved changes."
                  : "Your profile is up to date."}
              </span>
              <div style={row}>
                {isDirty && (
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={() => {
                      setDraft({
                        name: state.name,
                        headline: state.headline,
                        bio: state.bio,
                        college: state.college,
                        goal: state.goal,
                        skills: state.skills.join(", "),
                      });
                      setError("");
                      setMessage(
                        "Changes discarded. Your saved profile is unchanged."
                      );
                    }}
                  >
                    Discard edits
                  </button>
                )}
                <button type="submit" className="btn-primary">
                  <Check size={15} />
                  Save my identity
                </button>
              </div>
            </div>
          </form>
          <aside style={{ flex: "1 1 250px", display: "grid", gap: 20 }}>
            <section
              className="panel"
              style={{ ...box, background: "#fbf9ff" }}
            >
              <div style={{ color: purple, marginBottom: 16 }}>
                <Sparkles size={25} />
              </div>
              <h3 className="section-title" style={{ lineHeight: 1.5 }}>
                A story only you can tell.
              </h3>
              <p style={{ ...subtle, margin: "12px 0 18px" }}>
                You don’t need years of experience to have something worth
                sharing. Start with what you know, what you’ve tried, and what
                excites you.
              </p>
              <button
                className="btn-secondary"
                onClick={() => setPreview(true)}
              >
                See my profile
                <Eye size={14} />
              </button>
            </section>
            <section className="panel" style={box}>
              <h3 className="section-title" style={{ marginBottom: 13 }}>
                Make it yours
              </h3>
              <div style={{ display: "grid", gap: 15, ...subtle }}>
                <p style={{ display: "flex", gap: 9 }}>
                  <CheckCircle2
                    size={16}
                    color={purple}
                    style={{ flexShrink: 0, marginTop: 3 }}
                  />
                  Write a headline that sounds like you.
                </p>
                <p style={{ display: "flex", gap: 9 }}>
                  <CheckCircle2
                    size={16}
                    color={purple}
                    style={{ flexShrink: 0, marginTop: 3 }}
                  />
                  Include skills you can show in a project.
                </p>
                <p style={{ display: "flex", gap: 9 }}>
                  <CheckCircle2
                    size={16}
                    color={purple}
                    style={{ flexShrink: 0, marginTop: 3 }}
                  />
                  Keep growing. Your story can change.
                </p>
              </div>
              <Link
                href="/projects"
                style={{ ...row, color: purple, fontSize: 12, marginTop: 20 }}
              >
                Add something you’ve made
                <ArrowRight size={14} />
              </Link>
            </section>
            <p style={{ ...subtle, fontSize: 11, padding: "0 5px" }}>
              Saved locally in this browser. Download a plain-text resume to
              keep a copy of your saved profile and projects. No profile is
              published or sent to employers.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
