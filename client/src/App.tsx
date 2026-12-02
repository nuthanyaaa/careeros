import { lazy, Suspense, useEffect, useState } from "react";
import { Link, Route, Switch, useLocation } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  FolderGit2,
  HelpCircle,
  LayoutGrid,
  Menu,
  MessageCircle,
  Search,
  Send,
  Settings2,
  Sparkles,
  Target,
  Trash2,
  UserRound,
  X,
  Loader2,
  ShieldCheck,
  Command,
  Map,
} from "lucide-react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CareerProvider, useCareer, courses, milestones } from "./lib/career";
import Home from "./pages/Home";
const CareerAgent = lazy(() => import("./pages/AgentPage"));
const DiscoverPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.DiscoverPage }))
);
const RoadmapPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.RoadmapPage }))
);
const LearnPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.LearnPage }))
);
const ProjectsPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.ProjectsPage }))
);
const OpportunitiesPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.OpportunitiesPage }))
);
const IdentityPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.IdentityPage }))
);
const JobsPage = lazy(() =>
  import("./pages/JourneyPages").then(m => ({ default: m.JobsPage }))
);
import NotFound from "./pages/NotFound";
const navItems = [
  { path: "/", label: "My dashboard", icon: LayoutGrid },
  { path: "/discover", label: "Discover", icon: Compass },
  { path: "/roadmap", label: "My roadmap", icon: Map },
  { path: "/learn", label: "Learn & upskill", icon: BookOpen },
  { path: "/projects", label: "Build & showcase", icon: FolderGit2 },
  { path: "/opportunities", label: "Opportunities", icon: Target },
  { path: "/identity", label: "Professional identity", icon: UserRound },
  { path: "/jobs", label: "Internships & jobs", icon: Briefcase },
];
function Shell() {
  const [location, navigate] = useLocation();
  const { state } = useCareer();
  const [sidebar, setSidebar] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notifications, setNotifications] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const title =
    navItems.find(n => n.path === location)?.label ||
    (location === "/agent" ? "AI career guide" : "Workspace");
  useEffect(() => {
    setSidebar(false);
    setNotifications(false);
    setProfileOpen(false);
    window.scrollTo(0, 0);
    document.title = `${title} · CareerOS`;
  }, [location]);
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(p => !p);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setHelp(false);
        setSidebar(false);
        setNotifications(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);
  const searchResults = [
    ...navItems,
    ...courses.map(c => ({
      path: `/learn?course=${c.id}`,
      label: c.title,
      icon: BookOpen,
    })),
    {
      path: "/agent",
      label: "Ask Orbit, your AI career guide",
      icon: Sparkles,
    },
  ].filter(n => n.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="app-shell">
      {sidebar && (
        <button
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setSidebar(false)}
        />
      )}
      <aside className={`sidebar ${sidebar ? "is-open" : ""}`}>
        <Link href="/" className="brand">
          <img src="/logo.svg" alt="" />
          <span>
            Career<span className="brand-os">OS</span>
            <span className="brand-period">.</span>
          </span>
        </Link>
        <div className="workspace-select">
          <span className="workspace-avatar">A</span>
          <div>
            <strong>My workspace</strong>
            <span>Make room for what’s next</span>
          </div>
          <ChevronDown size={13} />
        </div>
        <span className="nav-heading">YOUR CAREER, CONNECTED</span>
        <nav aria-label="Main navigation">
          {navItems.map(n => (
            <Link
              key={n.path}
              href={n.path}
              className={`nav-link ${location === n.path ? "selected" : ""}`}
            >
              <n.icon size={18} strokeWidth={1.7} />
              <span>{n.label}</span>
              {location === n.path && <span className="nav-active-dot" />}
            </Link>
          ))}
        </nav>
        <div className="nav-divider" />
        <Link
          href="/agent"
          className={`nav-link agent-nav ${location === "/agent" ? "selected" : ""}`}
        >
          <Sparkles size={18} />
          <span>My AI career guide</span>
          <span className="new-badge">NEW</span>
        </Link>
        <div className="sidebar-spacer" />
        <div className="potential-card">
          <div className="potential-icon">
            <Sparkles size={18} />
            <span>Built for your potential.</span>
          </div>
          <p>
            A little direction can change
            <br />
            everything.
          </p>
          <Link href="/discover">
            Find your starting point <ArrowUpRight size={14} />
          </Link>
        </div>
        <button className="help-link" onClick={() => setHelp(true)}>
          <HelpCircle size={17} /> A little help?
        </button>
        <Link href="/identity" className="sidebar-profile">
          <span className="avatar">
            {state.name
              .split(" ")
              .map(x => x[0])
              .slice(0, 2)
              .join("")}
          </span>
          <div>
            <strong>{state.name}</strong>
            <span>Your next chapter starts here</span>
          </div>
          <ChevronRight size={15} />
        </Link>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumbs">
            <button
              className="icon-button mobile-toggle"
              aria-label="Open navigation"
              onClick={() => setSidebar(!sidebar)}
            >
              <Menu size={21} />
            </button>
            <span>My workspace</span>
            <ChevronRight size={12} />
            <strong>{title}</strong>
          </div>
          <div className="header-actions">
            <button
              className="search-trigger"
              onClick={() => {
                setSearchOpen(true);
                setQuery("");
              }}
            >
              <Search size={16} />
              <span>Find your next step...</span>
              <kbd>⌘ K</kbd>
            </button>
            <div className="popover-wrap">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setNotifications(!notifications)}
              >
                <Bell size={19} />
                <i />
              </button>
              {notifications && (
                <div className="header-popover notification-popover">
                  <h3>A little nudge forward</h3>
                  <Link href="/learn">
                    <BookOpen size={17} />
                    <div>
                      <strong>Your next lesson is waiting</strong>
                      <p>Keep your React learning streak going.</p>
                    </div>
                  </Link>
                  <Link href="/roadmap">
                    <Target size={17} />
                    <div>
                      <strong>Make your next milestone</strong>
                      <p>Your roadmap is ready when you are.</p>
                    </div>
                  </Link>
                  <span className="popover-note">
                    Personal reminders from your workspace
                  </span>
                </div>
              )}
            </div>
            <div className="header-divider" />
            <div className="popover-wrap">
              <button
                className="header-profile"
                aria-label="Profile menu"
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <span className="avatar small">
                  {state.name
                    .split(" ")
                    .map(x => x[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <ChevronDown size={13} />
              </button>
              {profileOpen && (
                <div className="header-popover profile-popover">
                  <strong>{state.name}</strong>
                  <span className="muted">Student workspace</span>
                  <Link href="/identity">
                    <UserRound size={16} /> My professional identity
                  </Link>
                  <button
                    onClick={() => {
                      setHelp(true);
                      setProfileOpen(false);
                    }}
                  >
                    <HelpCircle size={16} /> About this workspace
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="main-content">
          <Suspense
            fallback={
              <div className="page-loading">
                <Loader2 size={22} className="spin" />
                <span>Getting your next step ready…</span>
              </div>
            }
          >
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/discover" component={DiscoverPage} />
              <Route path="/roadmap" component={RoadmapPage} />
              <Route path="/learn" component={LearnPage} />
              <Route path="/projects" component={ProjectsPage} />
              <Route path="/opportunities" component={OpportunitiesPage} />
              <Route path="/identity" component={IdentityPage} />
              <Route path="/jobs" component={JobsPage} />
              <Route path="/agent" component={CareerAgent} />
              <Route component={NotFound} />
            </Switch>
          </Suspense>
        </main>
      </div>
      {searchOpen && (
        <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
          <section
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search CareerOS"
            onClick={e => e.stopPropagation()}
          >
            <div className="search-modal-input">
              <Search size={20} />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Where would you like to go?"
              />
              <button
                className="icon-button"
                onClick={() => setSearchOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <span className="eyebrow search-label">
              {query ? "MATCHING YOUR CURIOSITY" : "EXPLORE YOUR WORKSPACE"}
            </span>
            <div className="search-results">
              {searchResults.map((r, i) => (
                <button
                  key={i}
                  onClick={() => {
                    navigate(r.path);
                    setSearchOpen(false);
                  }}
                >
                  <r.icon size={18} />
                  <span>{r.label}</span>
                  <ArrowUpRight size={15} />
                </button>
              ))}
              {!searchResults.length && (
                <div className="empty-state">
                  No matches yet. Try “roadmap”, “React” or “projects”.
                </div>
              )}
            </div>
            <div className="search-footer">
              A little curiosity can take you a long way.{" "}
              <kbd>esc to close</kbd>
            </div>
          </section>
        </div>
      )}
      {help && (
        <div className="modal-backdrop" onClick={() => setHelp(false)}>
          <section
            className="panel info-modal"
            role="dialog"
            aria-modal="true"
            aria-label="About CareerOS"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close icon-button"
              onClick={() => setHelp(false)}
            >
              <X size={20} />
            </button>
            <div className="ai-symbol">
              <Sparkles size={22} />
            </div>
            <h2>Your future, in motion.</h2>
            <p>
              CareerOS brings your whole career journey together. Start with
              Discover, choose a direction, and use your roadmap to connect
              learning with real projects and your next opportunity.
            </p>
            <div className="info-notice">
              <ShieldCheck size={20} />
              <p>
                This is your browser-local student workspace. Profile edits,
                saved items and progress stay on this device. Example jobs and
                events are illustrative, not live listings. Orbit uses AI to
                provide guidance; it does not submit applications.
              </p>
            </div>
            <button
              className="btn-primary"
              onClick={() => {
                setHelp(false);
                navigate("/discover");
              }}
            >
              Find my starting point <ArrowRight size={16} />
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <CareerProvider>
            <Toaster />
            <Shell />
          </CareerProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
