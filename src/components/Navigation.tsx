import React from "react";
import {
  Home,
  School,
  BookOpen,
  Users,
  Network,
  FileText,
  BookMarked,
  Heart,
  Lightbulb,
  MessageSquare,
  Sparkles,
  Library,
  Database,
  Calendar as CalendarIcon,
  Mail,
  Quote,
  Target,
  HelpCircle,
  StickyNote,
  ClipboardList,
  ListChecks,
  Trophy,
  Info,
  Search,
  Newspaper,
  Link2,
  Book as BookIcon,
  Coffee,
} from "lucide-react";

const Navigation = () => {
  const pathname = typeof window !== "undefined"
    ? (window.location.hash?.replace(/^#/, "") || "/")
    : "/";

  const isActive = (to: string) => pathname === to;

  // Local Link component using hash navigation so this works outside Router
  const Link = ({ to, className, children }: any) => (
    <a href={`#${to}`} className={className}>{children}</a>
  );

  return (
    <nav className="w-64 bg-[#1877F2] text-white h-screen overflow-y-auto flex flex-col">
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <School className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">WTWS</h1>
              <p className="text-xs text-blue-100">Whole Teacher • Whole Student</p>
            </div>
          </div>
          <div className="flex gap-1">
            <span className="text-white bg-white/20 text-xs px-2 py-1 h-auto rounded font-medium">
              EN
            </span>
            <a
              href="#/fr"
              className="text-white hover:bg-white/10 text-xs px-2 py-1 h-auto rounded"
            >
              FR
            </a>
          </div>
        </div>

        <div className="flex-1 py-4">
          {/* START */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              START
            </div>
          </div>

          <Link
            to="/about"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/about" ? "bg-blue-600" : ""
            }`}
          >
            <Info className="mr-3 h-5 w-5" />
            About
          </Link>

          <Link
            to="/"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/" ? "bg-blue-600" : ""
            }`}
          >
            <Home className="mr-3 h-5 w-5" />
            Home
          </Link>
          <Link
            to="/schools"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/schools" ? "bg-blue-600" : ""
            }`}
          >
            <School className="mr-3 h-5 w-5" />
            Schools
          </Link>
          <Link
            to="/courses"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/courses" ? "bg-blue-600" : ""
            }`}
          >
            <BookOpen className="mr-3 h-5 w-5" />
            Courses
          </Link>
          <Link
            to="/students"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/students" ? "bg-blue-600" : ""
            }`}
          >
            <Users className="mr-3 h-5 w-5" />
            Students
          </Link>

          {/* TEACH */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              TEACH
            </div>
          </div>

          <Link
            to="/sco"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/sco" ? "bg-blue-600" : ""
            }`}
          >
            <Target className="mr-3 h-5 w-5" />
            SCO
          </Link>
          <Link
            to="/lesson-planning"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/lesson-planning" ? "bg-blue-600" : ""
            }`}
          >
            <FileText className="mr-3 h-5 w-5" />
            Lesson Planning
          </Link>
          <Link
            to="/games"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/games" ? "bg-blue-600" : ""
            }`}
          >
            <Sparkles className="mr-3 h-5 w-5" />
            Games And More
          </Link>

          <Link
            to="/tests"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/tests" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Tests
          </Link>
          <Link
            to="/units"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/units" ? "bg-blue-600" : ""
            }`}
          >
            <BookMarked className="mr-3 h-5 w-5" />
            Units
          </Link>

          {/* Projects */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Projects
            </div>
          </div>
          <Link
            to="/projects/school"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/projects/school" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            School Projects
          </Link>
          <Link
            to="/projects/class"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/projects/class" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Class Projects
          </Link>

          {/* Extra Curricular */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Extra Curricular
            </div>
          </div>
          <Link
            to="/extra/clubs"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/clubs" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Clubs
          </Link>
          <Link
            to="/extra/teams"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/teams" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Teams
          </Link>
          <Link
            to="/extra/committees"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/committees" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Committees
          </Link>
          <Link
            to="/extra/volunteering"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/volunteering" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Volunteering
          </Link>
          <Link
            to="/extra/mentor"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/mentor" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Mentor
          </Link>
          <Link
            to="/extra/mentee"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/extra/mentee" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Mentee
          </Link>

          {/* SELF CARE & GROWTH */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              SELF CARE & GROWTH
            </div>
          </div>

          <Link
            to="/reflections"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/reflections" ? "bg-blue-600" : ""
            }`}
          >
            <MessageSquare className="mr-3 h-5 w-5" />
            Reflections
          </Link>
          <Link
            to="/challenges"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/challenges" ? "bg-blue-600" : ""
            }`}
          >
            <Trophy className="mr-3 h-5 w-5" />
            Challenges
          </Link>
          <Link
            to="/teacher-wellness"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/teacher-wellness" ? "bg-blue-600" : ""
            }`}
          >
            <Lightbulb className="mr-3 h-5 w-5" />
            Teacher Wellness
          </Link>
          <Link
            to="/teacher-resources"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/teacher-resources" ? "bg-blue-600" : ""
            }`}
          >
            <Library className="mr-3 h-5 w-5" />
            Teacher Resources
          </Link>

          {/* Save Work */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Save Work
            </div>
          </div>
          <Link
            to="/data-management"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/data-management" ? "bg-blue-600" : ""
            }`}
          >
            <Database className="mr-3 h-5 w-5" />
            Data Management
          </Link>

          {/* Organize */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Organize
            </div>
          </div>
          <Link
            to="/events"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/events" ? "bg-blue-600" : ""
            }`}
          >
            <CalendarIcon className="mr-3 h-5 w-5" />
            Events
          </Link>
          <Link
            to="/calendar"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/calendar" ? "bg-blue-600" : ""
            }`}
          >
            <CalendarIcon className="mr-3 h-5 w-5" />
            Calendar
          </Link>
          <Link
            to="/communications"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/communications" ? "bg-blue-600" : ""
            }`}
          >
            <Mail className="mr-3 h-5 w-5" />
            Communications
          </Link>
          <Link
            to="/questions"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/questions" ? "bg-blue-600" : ""
            }`}
          >
            <HelpCircle className="mr-3 h-5 w-5" />
            Questions
          </Link>
          <Link
            to="/notes"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/notes" ? "bg-blue-600" : ""
            }`}
          >
            <StickyNote className="mr-3 h-5 w-5" />
            Notes
          </Link>
          <Link
            to="/links"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/links" ? "bg-blue-600" : ""
            }`}
          >
            <Link2 className="mr-3 h-5 w-5" />
            Links
          </Link>
          <Link
            to="/books"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/books" ? "bg-blue-600" : ""
            }`}
          >
            <BookIcon className="mr-3 h-5 w-5" />
            Books
          </Link>

          {/* Planning */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Planning
            </div>
          </div>
          <Link
            to="/planning/todo"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/planning/todo" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            To do
          </Link>
          <Link
            to="/long-range-plans"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/long-range-plans" ? "bg-blue-600" : ""
            }`}
          >
            <ListChecks className="mr-3 h-5 w-5" />
            Long Range Plans
          </Link>

          <div className="mt-6 pt-4 border-t border-white/10">
            <Link
              to="/search"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/search" ? "bg-blue-600" : ""
              }`}
            >
              <Search className="mr-3 h-5 w-5" />
              Search
            </Link>
            <Link
              to="/site-news"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/site-news" ? "bg-blue-600" : ""
              }`}
            >
              <Newspaper className="mr-3 h-5 w-5" />
              Site News
            </Link>
            <Link
              to="/motivation"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/motivation" ? "bg-blue-600" : ""
              }`}
            >
              <Quote className="mr-3 h-5 w-5" />
              Motivation
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-auto p-6">
        {/* Donate button */}
        <a
          href="https://ko-fi.com/nejoapps"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full bg-[#FF5E5B] hover:bg-[#e54a47] text-white font-bold text-sm px-4 py-3 rounded-xl shadow-md transition-all hover:scale-[1.02] mb-4"
        >
          <Coffee className="w-4 h-4" />
          Support Us — Donate
        </a>

        <div className="p-4 bg-white/5 rounded-md">
          <div className="text-sm font-medium mb-1">Daily Quote</div>
          <p className="text-xs text-white/80 italic">
            "The best teachers are those who show you where to look but don't tell
            you what to see."
          </p>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;