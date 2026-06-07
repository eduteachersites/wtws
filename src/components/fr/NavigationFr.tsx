import React from "react";
import { cn } from "@/lib/utils";
import {
  Home,
  School,
  BookOpen,
  Users,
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
  Network,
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

const NavigationFr = () => {
  const pathname = typeof window !== "undefined"
    ? (window.location.hash?.replace(/^#/, "") || "/fr")
    : "/fr";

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
            <a
              href="#/"
              className="text-white hover:bg-white/10 text-xs px-2 py-1 h-auto rounded"
            >
              EN
            </a>
            <span className="text-white bg-white/20 text-xs px-2 py-1 h-auto rounded font-medium">
              FR
            </span>
          </div>
        </div>

        <div className="flex-1 py-4">
          {/* DÉMARRER */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              DÉMARRER
            </div>
          </div>

          <Link
            to="/fr/about"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/about" ? "bg-blue-600" : ""
            }`}
          >
            <Info className="mr-3 h-5 w-5" />
            À propos
          </Link>

          <Link
            to="/fr"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr" ? "bg-blue-600" : ""
            }`}
          >
            <Home className="mr-3 h-5 w-5" />
            Accueil
          </Link>
          <Link
            to="/fr/schools"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/schools" ? "bg-blue-600" : ""
            }`}
          >
            <School className="mr-3 h-5 w-5" />
            Écoles
          </Link>
          <Link
            to="/fr/courses"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/courses" ? "bg-blue-600" : ""
            }`}
          >
            <BookOpen className="mr-3 h-5 w-5" />
            Cours
          </Link>
          <Link
            to="/fr/students"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/students" ? "bg-blue-600" : ""
            }`}
          >
            <Users className="mr-3 h-5 w-5" />
            Élèves
          </Link>
          {/* Dynamique de classe supprimée */}

          {/* ENSEIGNER */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              ENSEIGNER
            </div>
          </div>

          <Link
            to="/fr/ras"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/ras" ? "bg-blue-600" : ""
            }`}
          >
            <Target className="mr-3 h-5 w-5" />
            RAS
          </Link>
          <Link
            to="/fr/lesson-planning"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/lesson-planning" ? "bg-blue-600" : ""
            }`}
          >
            <FileText className="mr-3 h-5 w-5" />
            Plans de Leçon
          </Link>
          <Link
            to="/fr/games"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/games" ? "bg-blue-600" : ""
            }`}
          >
            <Sparkles className="mr-3 h-5 w-5" />
            Jeux et plus
          </Link>

          <Link
            to="/fr/tests"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/tests" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Tests
          </Link>
          <Link
            to="/fr/units"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/units" ? "bg-blue-600" : ""
            }`}
          >
            <BookMarked className="mr-3 h-5 w-5" />
            Unités
          </Link>

          {/* Catégorie Opportunités supprimée; intégrée dans Plans de Leçon */}

          {/* Projets */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Projets
            </div>
          </div>
          <Link
            to="/fr/projects/school"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/projects/school" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Projets d'école
          </Link>
          <Link
            to="/fr/projects/class"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/projects/class" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Projets de classe
          </Link>

          {/* Parascolaire */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Parascolaire
            </div>
          </div>
          <Link
            to="/fr/extra/clubs"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/clubs" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Clubs
          </Link>
          <Link
            to="/fr/extra/teams"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/teams" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Équipes
          </Link>
          <Link
            to="/fr/extra/committees"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/committees" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Comités
          </Link>
          <Link
            to="/fr/extra/volunteering"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/volunteering" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Bénévolat
          </Link>
          <Link
            to="/fr/extra/mentor"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/mentor" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Mentor
          </Link>
          <Link
            to="/fr/extra/mentee"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/extra/mentee" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            Mentoré
          </Link>

          {/* BIEN-ÊTRE & CROISSANCE */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              BIEN-ÊTRE & CROISSANCE
            </div>
          </div>
          <Link
            to="/fr/reflections"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/reflections" ? "bg-blue-600" : ""
            }`}
          >
            <MessageSquare className="mr-3 h-5 w-5" />
            Réflexions
          </Link>
          <Link
            to="/fr/defi"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/defi" ? "bg-blue-600" : ""
            }`}
          >
            <Trophy className="mr-3 h-5 w-5" />
            Défi
          </Link>
          <Link
            to="/fr/teacher-wellness"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/teacher-wellness" ? "bg-blue-600" : ""
            }`}
          >
            <Lightbulb className="mr-3 h-5 w-5" />
            Bien-être des Enseignants
          </Link>
          <Link
            to="/fr/teacher-resources"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/teacher-resources" ? "bg-blue-600" : ""
            }`}
          >
            <Library className="mr-3 h-5 w-5" />
            Ressources pour Enseignants
          </Link>

          {/* Sauvegarder */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Sauvegarder
            </div>
          </div>
          <Link
            to="/fr/data-management"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/data-management" ? "bg-blue-600" : ""
            }`}
          >
            <Database className="mr-3 h-5 w-5" />
            Gestion des Données
          </Link>

          {/* Organiser */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Organiser
            </div>
          </div>
          <Link
            to="/fr/events"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/events" ? "bg-blue-600" : ""
            }`}
          >
            <CalendarIcon className="mr-3 h-5 w-5" />
            Événements
          </Link>
          <Link
            to="/fr/calendar"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/calendar" ? "bg-blue-600" : ""
            }`}
          >
            <CalendarIcon className="mr-3 h-5 w-5" />
            Calendrier
          </Link>
          <Link
            to="/fr/communications"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/communications" ? "bg-blue-600" : ""
            }`}
          >
            <Mail className="mr-3 h-5 w-5" />
            Communications
          </Link>
          <Link
            to="/fr/questions"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/questions" ? "bg-blue-600" : ""
            }`}
          >
            <HelpCircle className="mr-3 h-5 w-5" />
            Questions
          </Link>
          <Link
            to="/fr/notes"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/notes" ? "bg-blue-600" : ""
            }`}
          >
            <StickyNote className="mr-3 h-5 w-5" />
            Notes
          </Link>
          <Link
            to="/fr/links"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/links" ? "bg-blue-600" : ""
            }`}
          >
            <Link2 className="mr-3 h-5 w-5" />
            Liens
          </Link>
          <Link
            to="/fr/books"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/books" ? "bg-blue-600" : ""
            }`}
          >
            <BookIcon className="mr-3 h-5 w-5" />
            Livres
          </Link>

          {/* Planification */}
          <div className="relative my-[30px]">
            <div className="border-t border-white/80" />
            <div className="absolute -top-3 left-4 bg-[#1877F2] px-2 text-[10px] font-semibold tracking-wider text-white uppercase">
              Planification
            </div>
          </div>
          <Link
            to="/fr/planning/todo"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/planning/todo" ? "bg-blue-600" : ""
            }`}
          >
            <ClipboardList className="mr-3 h-5 w-5" />
            À faire
          </Link>
          <Link
            to="/fr/long-range-plans"
            className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
              pathname === "/fr/long-range-plans" ? "bg-blue-600" : ""
            }`}
          >
            <ListChecks className="mr-3 h-5 w-5" />
            Plans à long terme
          </Link>

          <div className="mt-6 pt-4 border-t border-white/10">
            <Link
              to="/fr/search"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/fr/search" ? "bg-blue-600" : ""
              }`}
            >
              <Search className="mr-3 h-5 w-5" />
              Recherche
            </Link>
            <Link
              to="/fr/site-news"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/fr/site-news" ? "bg-blue-600" : ""
              }`}
            >
              <Newspaper className="mr-3 h-5 w-5" />
              nouvelles du site
            </Link>
            <Link
              to="/fr/motivation"
              className={`flex items-center px-4 py-2 hover:bg-blue-600 transition-colors ${
                pathname === "/fr/motivation" ? "bg-blue-600" : ""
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
          Soutenez-nous — Faire un don
        </a>

        <div className="p-4 bg-white/5 rounded-md">
          <div className="text-sm font-medium mb-1">Citation du Jour</div>
          <p className="text-xs text-white/80 italic">
            "Les meilleurs enseignants sont ceux qui vous montrent où regarder mais ne vous disent pas quoi voir."
          </p>
        </div>
      </div>
    </nav>
  );
};

export default NavigationFr;