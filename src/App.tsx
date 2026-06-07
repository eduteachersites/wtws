import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import NavigationFr from "./components/fr/NavigationFr";
import Home from "./components/home";
import Dashboard from "./components/Dashboard";
import DashboardFr from "./components/fr/DashboardFr";
import Schools from "./components/Schools";
import SchoolsFr from "./components/fr/SchoolsFr";
import Courses from "./components/Courses";
import CoursesFr from "./components/fr/CoursesFr";
import Students from "./components/Students";
import StudentsFr from "./components/fr/StudentsFr";
import StudentDetail from "./components/StudentDetail";
import StudentReporting from "./components/StudentReporting";
import StudentReportingFr from "./components/fr/StudentReportingFr";
import LessonPlanning from "./components/LessonPlanning";
import LessonPlanningFr from "./components/fr/LessonPlanningFr";
import Units from "./components/Units";
import UnitsFr from "./components/fr/UnitsFr";
import SELLessons from "./components/SELLessons";
import SELLessonsFr from "./components/fr/SELLessonsFr";
import Transdisciplinary from "./components/Transdisciplinary";
import TransdisciplinaryFr from "./components/fr/TransdisciplinaryFr";
import Reflections from "./components/Reflections";
import ReflectionsFr from "./components/fr/ReflectionsFr";
import SCO from "./components/SCO";
import RAS from "./components/fr/RAS";
import TeacherWellness from "./components/TeacherWellness";
import TeacherWellnessFr from "./components/fr/TeacherWellnessFr";
import TeacherResources from "./components/TeacherResources";
import TeacherResourcesFr from "./components/fr/TeacherResourcesFr";
import DataManagement from "./components/DataManagement";
import DataManagementFr from "./components/fr/DataManagementFr";
import Events from "./components/Events";
import EventsFr from "./components/fr/EventsFr";
import Calendar from "./components/Calendar";
import CalendarFr from "./components/fr/CalendarFr";
import Communications from "./components/Communications";
import CommunicationsFr from "./components/fr/CommunicationsFr";
import Motivation from "./components/Motivation";
import MotivationFr from "./components/fr/MotivationFr";
import StudentView from "./components/StudentView";
import StudentReports from "./components/StudentReports";
import Questions from "./components/Questions";
import Notes from "./components/Notes";
import Tests from "./components/Tests";
import LongRangePlans from "./components/LongRangePlans";
import Challenges from "./components/Challenges";
import About from "./components/About";
// Opportunities removed from routing
import SiteNews from "./components/SiteNews";
import { Toaster } from "@/components/ui/toaster";
import ErrorBoundary from "./components/ErrorBoundary";
import GlobalErrorHandler from "./components/GlobalErrorHandler";
import PlanningTodo from "@/components/PlanningTodo";
import Search from "./components/Search";
import SearchFr from "./components/fr/SearchFr";
import ProjectsPage from "./components/ProjectsPage";
import ExtraNotesPage from "./components/ExtraNotesPage";
import GamesAndMore from "./components/GamesAndMore";
import GamesAndMoreFr from "./components/fr/GamesAndMoreFr";
import Links from "./components/Links";
import Books from "./components/Books";
import DonationPopup from "./components/DonationPopup";
import SiteFooter from "./components/SiteFooter";
import TermsPage from "./components/TermsPage";
import PrivacyPage from "./components/PrivacyPage";

function App() {
  return (
    <Router>
      <GlobalErrorHandler />
      <DonationPopup />
      <Routes>
        {/* English Routes */}
        <Route
          path="/*"
          element={
            <ErrorBoundary>
              <div className="flex h-screen bg-gray-50">
                <Navigation />
                <main className="flex-1 overflow-auto flex flex-col">
                  <div className="flex-1">
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/schools" element={<Schools />} />
                      <Route path="/courses" element={<Courses />} />
                      <Route path="/students" element={<Students />} />
                      <Route path="/students/:id" element={<StudentDetail />} />
                      <Route path="/students/:id/view" element={<StudentView />} />
                      <Route path="/students/:id/reporting" element={<StudentReporting />} />
                      <Route path="/students/:studentId/reports" element={<StudentReports />} />
                      <Route path="/lesson-planning" element={<LessonPlanning />} />
                      <Route path="/units" element={<Units />} />
                      <Route path="/sel-lessons" element={<SELLessons />} />
                      <Route path="/transdisciplinary" element={<Transdisciplinary />} />
                      <Route path="/sco" element={<SCO />} />
                      <Route path="/reflections" element={<Reflections />} />
                      <Route path="/teacher-wellness" element={<TeacherWellness />} />
                      <Route path="/teacher-resources" element={<TeacherResources />} />
                      <Route path="/data-management" element={<DataManagement />} />
                      <Route path="/events" element={<Events />} />
                      <Route path="/calendar" element={<Calendar />} />
                      <Route path="/communications" element={<Communications />} />
                      <Route path="/motivation" element={<Motivation />} />
                      <Route path="/search" element={<Search />} />
                      <Route path="/site-news" element={<SiteNews />} />
                      {/* Organize additions */}
                      <Route path="/links" element={<Links />} />
                      <Route path="/books" element={<Books />} />
                      <Route path="/projects/school" element={<ProjectsPage mode="school" />} />
                      <Route path="/projects/class" element={<ProjectsPage mode="class" />} />
                      {/* Extra Curricular */}
                      <Route path="/extra/clubs" element={<ExtraNotesPage title="Clubs" byline="School clubs I'm involved in" storageKey="wtws-extra-clubs" />} />
                      <Route path="/extra/teams" element={<ExtraNotesPage title="Teams" byline="Teams I'm coaching or helping with" storageKey="wtws-extra-teams" />} />
                      <Route path="/extra/committees" element={<ExtraNotesPage title="Committees" byline="School or Board of Ed committees I'm on" storageKey="wtws-extra-committees" />} />
                      <Route path="/extra/volunteering" element={<ExtraNotesPage title="Volunteering" byline="Things I've volunteered to help with" storageKey="wtws-extra-volunteering" />} />
                      <Route path="/extra/mentor" element={<ExtraNotesPage title="Mentor" byline="People and other Teachers I'm Mentoring" storageKey="wtws-extra-mentor" />} />
                      <Route path="/extra/mentee" element={<ExtraNotesPage title="Mentee" byline="Things I'm working on with my mentor" storageKey="wtws-extra-mentee" />} />

                      {/* New pages */}
                      <Route path="/questions" element={<Questions />} />
                      <Route path="/notes" element={<Notes />} />
                      <Route path="/tests" element={<Tests />} />
                      <Route path="/long-range-plans" element={<LongRangePlans />} />
                      <Route path="/challenges" element={<Challenges />} />
                      {/* Opportunities category removed */}
                      <Route path="/planning/todo" element={<PlanningTodo />} />
                      {/* New */}
                      <Route path="/games" element={<GamesAndMore />} />
                      <Route path="/terms" element={<TermsPage />} />
                      <Route path="/privacy" element={<PrivacyPage />} />
                    </Routes>
                  </div>
                  <SiteFooter />
                </main>
              </div>
            </ErrorBoundary>
          }
        />

        {/* French Routes */}
        <Route path="/fr/*" element={
          <ErrorBoundary>
            <div className="flex h-screen bg-gray-50">
              <NavigationFr />
              <main className="flex-1 overflow-auto flex flex-col">
                <div className="flex-1">
                  <Routes>
                    <Route path="/" element={<DashboardFr />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/schools" element={<SchoolsFr />} />
                    <Route path="/courses" element={<CoursesFr />} />
                    <Route path="/students" element={<StudentsFr />} />
                    <Route path="/students/:id" element={<StudentDetail />} />
                    <Route path="/students/:id/view" element={<StudentView />} />
                    <Route path="/students/:id/reporting" element={<StudentReportingFr />} />
                    <Route path="/lesson-planning" element={<LessonPlanningFr />} />
                    <Route path="/units" element={<UnitsFr />} />
                    <Route path="/sel-lessons" element={<SELLessonsFr />} />
                    <Route path="/transdisciplinary" element={<TransdisciplinaryFr />} />
                    <Route path="/ras" element={<RAS />} />
                    <Route path="/reflections" element={<ReflectionsFr />} />
                    <Route path="/teacher-wellness" element={<TeacherWellnessFr />} />
                    <Route path="/teacher-resources" element={<TeacherResourcesFr />} />
                    <Route path="/data-management" element={<DataManagementFr />} />
                    <Route path="/events" element={<EventsFr />} />
                    <Route path="/calendar" element={<CalendarFr />} />
                    <Route path="/communications" element={<CommunicationsFr />} />
                    <Route path="/motivation" element={<MotivationFr />} />
                    <Route path="/search" element={<SearchFr />} />
                    <Route path="/site-news" element={<SiteNews />} />
                    {/* Organiser ajouts */}
                    <Route path="/links" element={<Links />} />
                    <Route path="/books" element={<Books />} />
                    {/* Dynamique de classe supprimée */}
                    <Route path="/projects/school" element={<ProjectsPage mode="school" />} />
                    <Route path="/projects/class" element={<ProjectsPage mode="class" />} />
                    {/* Parascolaire */}
                    <Route path="/extra/clubs" element={<ExtraNotesPage title="Clubs" byline="Clubs scolaires auxquels je participe" storageKey="wtws-extra-clubs-fr" />} />
                    <Route path="/extra/teams" element={<ExtraNotesPage title="Équipes" byline="Équipes que j'entraîne ou j'aide" storageKey="wtws-extra-teams-fr" />} />
                    <Route path="/extra/committees" element={<ExtraNotesPage title="Comités" byline="Comités scolaires ou de la commission scolaire auxquels je siège" storageKey="wtws-extra-committees-fr" />} />
                    <Route path="/extra/volunteering" element={<ExtraNotesPage title="Bénévolat" byline="Activités auxquelles je me suis porté bénévole" storageKey="wtws-extra-volunteering-fr" />} />
                    <Route path="/extra/mentor" element={<ExtraNotesPage title="Mentor" byline="Personnes et enseignants que je mentor" storageKey="wtws-extra-mentor-fr" />} />
                    <Route path="/extra/mentee" element={<ExtraNotesPage title="Mentoré" byline="Choses sur lesquelles je travaille avec mon mentor" storageKey="wtws-extra-mentee-fr" />} />

                    {/* New FR pages (reuse EN components) */}
                    <Route path="/questions" element={<Questions />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/tests" element={<Tests />} />
                    <Route path="/long-range-plans" element={<LongRangePlans />} />
                    <Route path="/defi" element={<Challenges title="Défis" />} />
                    <Route path="/fr/tests" element={<Tests />} />
                    {/* Opportunities category removed (FR) */}
                    <Route path="planning/todo" element={<PlanningTodo />} />
                    {/* New FR */}
                    <Route path="/games" element={<GamesAndMoreFr />} />
                    <Route path="/terms" element={<TermsPage />} />
                    <Route path="/privacy" element={<PrivacyPage />} />
                  </Routes>
                </div>
                <SiteFooter />
              </main>
            </div>
          </ErrorBoundary>
        } />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;