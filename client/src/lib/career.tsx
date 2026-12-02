import React, { createContext, useContext, useState } from "react";

export const milestones = [
  {
    id: "foundations",
    title: "Build your foundation",
    subtitle: "HTML, CSS & JavaScript",
    week: "Weeks 1–2",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "react",
    title: "Think in components",
    subtitle: "React & modern frontend",
    week: "Weeks 3–4",
    skills: ["React", "TypeScript", "Git"],
  },
  {
    id: "project",
    title: "Build something real",
    subtitle: "Your first full-stack project",
    week: "Weeks 5–6",
    skills: ["Node.js", "APIs", "Databases"],
  },
  {
    id: "launch",
    title: "Get opportunity-ready",
    subtitle: "Portfolio & interview prep",
    week: "Weeks 7–8",
    skills: ["Portfolio", "Interviews", "Networking"],
  },
];
export const courses = [
  {
    id: "react",
    title: "React: from concepts to components",
    provider: "freeCodeCamp",
    category: "Development",
    duration: "6 hours",
    lessons: 12,
    color: "violet",
    label: "REACT",
    url: "https://www.freecodecamp.org/learn/front-end-development-libraries/",
  },
  {
    id: "design",
    title: "Design experiences people love",
    provider: "Google · Coursera",
    category: "Design",
    duration: "8 hours",
    lessons: 16,
    color: "peach",
    label: "DESIGN",
    url: "https://www.coursera.org/professional-certificates/google-ux-design",
  },
  {
    id: "python",
    title: "Python for curious problem-solvers",
    provider: "Kaggle Learn",
    category: "Data & AI",
    duration: "5 hours",
    lessons: 10,
    color: "mint",
    label: "PYTHON",
    url: "https://www.kaggle.com/learn/python",
  },
  {
    id: "git",
    title: "Git & GitHub essentials",
    provider: "GitHub Skills",
    category: "Development",
    duration: "2 hours",
    lessons: 6,
    color: "blue",
    label: "GIT",
    url: "https://skills.github.com/",
  },
];
export const opportunities = [
  {
    id: "hack",
    title: "Build for Better Hackathon",
    company: "Devfolio community",
    type: "Hackathon",
    location: "Online",
    deadline: "Open-ended demo",
    color: "violet",
    initial: "B",
    description:
      "Team up to build a thoughtful solution to an everyday problem. Plan a prototype, present your idea, and add a meaningful project to your portfolio.",
    tags: ["Beginner friendly", "Team of 2–4"],
  },
  {
    id: "design",
    title: "Student Design Challenge",
    company: "Design collective",
    type: "Competition",
    location: "Remote",
    deadline: "Open-ended demo",
    color: "peach",
    initial: "D",
    description:
      "Redesign a digital experience for your campus community. Submit a case study explaining your research, design choices and final prototype.",
    tags: ["UI/UX", "Portfolio builder"],
  },
  {
    id: "open",
    title: "Open Source Launchpad",
    company: "Open source community",
    type: "Student program",
    location: "Online",
    deadline: "Open-ended demo",
    color: "mint",
    initial: "O",
    description:
      "Explore beginner-friendly open source contributions, learn to collaborate with maintainers and document your first pull request.",
    tags: ["Open source", "Mentorship"],
  },
];
export const jobs = [
  {
    id: "frontend",
    title: "Frontend Developer Intern",
    company: "Pixel Studio",
    type: "Internship",
    location: "Remote",
    salary: "₹15k–25k / month",
    color: "violet",
    initial: "P",
    description:
      "Build accessible interfaces with a small product team. Practice React, TypeScript and collaborative development.",
    skills: ["React", "JavaScript", "CSS"],
    match: 94,
  },
  {
    id: "ux",
    title: "Product Design Intern",
    company: "Forma",
    type: "Internship",
    location: "Bengaluru · Hybrid",
    salary: "₹20k–30k / month",
    color: "peach",
    initial: "f",
    description:
      "Help turn research into usable product experiences. Create wireframes, prototypes and clear design documentation.",
    skills: ["Figma", "UI/UX", "Prototyping"],
    match: 88,
  },
  {
    id: "software",
    title: "Junior Software Engineer",
    company: "Northstar",
    type: "Full-time",
    location: "Hyderabad · On-site",
    salary: "₹6–9 LPA",
    color: "mint",
    initial: "N",
    description:
      "Work across a modern web stack, ship thoughtful features and learn from engineers in a supportive product team.",
    skills: ["JavaScript", "Node.js", "Git"],
    match: 86,
  },
];
export type Project = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  status: "In progress" | "Completed";
  url?: string;
};
export type CareerState = {
  name: string;
  headline: string;
  bio: string;
  college: string;
  goal: string;
  skills: string[];
  completed: string[];
  completedByGoal: Record<string, string[]>;
  courseProgress: Record<string, number>;
  saved: string[];
  applications: Record<string, string>;
  projects: Project[];
  interests: string[];
  discoveryDone: boolean;
  discoveryAnswers?: string[][];
  tasks: string[];
};
const initial: CareerState = {
  name: "Alex Morgan",
  headline: "Aspiring Full-Stack Developer",
  college: "Computer Science · 3rd year",
  bio: "Curious builder, creative problem-solver, and lifelong learner. Turning ideas into useful digital experiences, one project at a time.",
  goal: "Full-Stack Developer",
  skills: ["JavaScript", "HTML", "CSS", "React", "Git"],
  completed: ["foundations"],
  completedByGoal: {},
  courseProgress: { react: 4, design: 0, python: 0, git: 2 },
  saved: [],
  applications: {},
  projects: [
    {
      id: "portfolio",
      title: "Personal portfolio",
      description:
        "A home for my projects, skills, and story. Built with React and a little personality.",
      skills: ["React", "CSS"],
      status: "In progress",
    },
    {
      id: "weather",
      title: "Weatherly",
      description:
        "A clean weather app with live forecasts and location-based search.",
      skills: ["JavaScript", "APIs"],
      status: "Completed",
    },
  ],
  interests: ["Technology", "Problem solving"],
  discoveryDone: false,
  tasks: [],
};
export function applyCareerUpdate(
  previous: CareerState,
  patch: Partial<CareerState>
): CareerState {
  if (patch.goal && patch.goal !== previous.goal) {
    return {
      ...previous,
      ...patch,
      completedByGoal: {
        ...previous.completedByGoal,
        [previous.goal]: previous.completed,
      },
      completed: previous.completedByGoal[patch.goal] || [],
    };
  }
  return { ...previous, ...patch };
}
const Context = createContext<{
  state: CareerState;
  update: (patch: Partial<CareerState>) => void;
  toggleSaved: (id: string) => void;
}>({ state: initial, update: () => {}, toggleSaved: () => {} });
export function CareerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CareerState>(() => {
    try {
      const s = localStorage.getItem("careeros-v1");
      return s ? { ...initial, ...JSON.parse(s) } : initial;
    } catch {
      return initial;
    }
  });
  const update = (patch: Partial<CareerState>) =>
    setState(prev => {
      const next = applyCareerUpdate(prev, patch);
      localStorage.setItem("careeros-v1", JSON.stringify(next));
      return next;
    });
  const toggleSaved = (id: string) =>
    setState(prev => {
      const next = {
        ...prev,
        saved: prev.saved.includes(id)
          ? prev.saved.filter(x => x !== id)
          : [...prev.saved, id],
      };
      localStorage.setItem("careeros-v1", JSON.stringify(next));
      return next;
    });
  return (
    <Context.Provider value={{ state, update, toggleSaved }}>
      {children}
    </Context.Provider>
  );
}
export const useCareer = () => useContext(Context);

export function getCareerMilestones(goal: string) {
  const tracks: Record<string, [string, string, string[]][]> = {
    design: [
      [
        "Understand people & problems",
        "Research & design foundations",
        ["Research", "Empathy", "Accessibility"],
      ],
      [
        "Turn insights into ideas",
        "Wireframes & prototypes",
        ["Figma", "Wireframes", "Prototyping"],
      ],
      [
        "Build a design case study",
        "Test a real experience",
        ["User testing", "Case studies", "Iteration"],
      ],
      [
        "Get opportunity-ready",
        "Portfolio & interview prep",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ],
    data: [
      [
        "Get comfortable with data",
        "Statistics & useful questions",
        ["Spreadsheets", "Statistics", "Critical thinking"],
      ],
      [
        "Build your analysis toolkit",
        "Python, SQL & data cleaning",
        ["Python", "SQL", "Pandas"],
      ],
      [
        "Find a story in real data",
        "An end-to-end data project",
        ["Data cleaning", "Visualization", "Storytelling"],
      ],
      [
        "Get opportunity-ready",
        "Portfolio & interview prep",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ],
    product: [
      [
        "Understand product thinking",
        "Customer problems & outcomes",
        ["Research", "Strategy", "Empathy"],
      ],
      [
        "Learn to prioritize",
        "Discovery, metrics & requirements",
        ["Prioritization", "Metrics", "Communication"],
      ],
      [
        "Create a product case study",
        "Validate a useful solution",
        ["Roadmapping", "Validation", "Storytelling"],
      ],
      [
        "Get opportunity-ready",
        "Case interviews & networking",
        ["Portfolio", "Interviews", "Networking"],
      ],
    ],
  };
  const key = /design|ux/i.test(goal)
    ? "design"
    : /data|analyst|ai/i.test(goal)
      ? "data"
      : /product manager|business|management/i.test(goal)
        ? "product"
        : "";
  return milestones.map((m, i) =>
    tracks[key]
      ? {
          ...m,
          title: tracks[key][i][0],
          subtitle: tracks[key][i][1],
          skills: tracks[key][i][2],
        }
      : m
  );
}
export function getRecommendedCourses(goal: string) {
  const preferred = /design|ux|product manager/i.test(goal)
    ? "design"
    : /data|analyst|ai/i.test(goal)
      ? "python"
      : "react";
  return [...courses].sort(
    (a, b) => Number(b.id === preferred) - Number(a.id === preferred)
  );
}
