import React, { createContext, useContext, useState } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type Language = "en" | "fr";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.schools": "Schools",
    "nav.courses": "Courses",
    "nav.students": "Students",
    "nav.lessonPlanning": "Lesson Planning",
    "nav.teacherWellness": "Teacher Wellness",
    "nav.dataManagement": "Data Management",
    
    // Common
    "common.add": "Add",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.back": "Back",
    "common.search": "Search",
    "common.view": "View",
    "common.actions": "Actions",
    "common.date": "Date",
    "common.notes": "Notes",
    "common.description": "Description",
    "common.title": "Title",
    "common.name": "Name",
    "common.email": "Email",
    "common.phone": "Phone",
    
    // Students
    "students.title": "Students",
    "students.addStudent": "Add Student",
    "students.editProfile": "Edit Profile",
    "students.reporting": "Reporting",
    "students.viewDetails": "View",
    "students.firstName": "First Name",
    "students.lastName": "Last Name",
    "students.grade": "Grade",
    "students.dateOfBirth": "Date of Birth",
    "students.parentName": "Parent Name",
    "students.parentEmail": "Parent Email",
    "students.parentPhone": "Parent Phone",
    "students.course": "Course",
    "students.selectCourse": "Select a course",
    "students.noStudents": "No students yet. Start by adding a student!",
    "students.created": "Created",
    "students.born": "Born",
    "students.notFound": "Student not found",
    "students.backToStudents": "Back to Students",
    
    // Course Marks
    "courseMarks.title": "Course Marks",
    "courseMarks.overallGrades": "Overall Course Grades",
    "courseMarks.courseGrade": "Course Grade",
    "courseMarks.noAssignments": "No assignments graded yet",
    "courseMarks.basedOn": "Based on",
    "courseMarks.assignment": "assignment",
    "courseMarks.assignments": "assignments",
    "courseMarks.noCourses": "No courses assigned to this student.",
    
    // Assignment Marks
    "marks.title": "Assignment Marks",
    "marks.addMark": "Add Mark",
    "marks.addNewMark": "Add New Mark",
    "marks.assignmentName": "Assignment Name",
    "marks.mark": "Mark",
    "marks.outOf": "Out of",
    "marks.courseAverage": "Course Average",
    "marks.noMarks": "No marks recorded yet. Start by adding a mark!",
    "marks.saveMark": "Save Mark",
    "marks.deleteMark": "Delete Mark",
    "marks.deleteConfirm": "Are you sure you want to delete this mark?",
    
    // Behaviour
    "behaviour.title": "Behaviour",
    "behaviour.addNote": "Add Behaviour Note",
    "behaviour.addNewNote": "Add Behaviour Note",
    "behaviour.type": "Type",
    "behaviour.positive": "Positive",
    "behaviour.concern": "Concern",
    "behaviour.neutral": "Neutral",
    "behaviour.action": "Action Taken",
    "behaviour.actionPlaceholder": "What action was taken...",
    "behaviour.descriptionPlaceholder": "Describe the behaviour...",
    "behaviour.saveNote": "Save Note",
    "behaviour.deleteNote": "Delete Note",
    "behaviour.deleteConfirm": "Are you sure you want to delete this behaviour note?",
    "behaviour.noNotes": "No behaviour notes yet. Start by adding a note!",
    
    // Good To Know
    "goodToKnow.title": "Good To Know",
    "goodToKnow.addNote": "Add Good To Know Note",
    "goodToKnow.category": "Category",
    "goodToKnow.learningStyle": "Learning Style",
    "goodToKnow.interest": "Interest",
    "goodToKnow.family": "Family",
    "goodToKnow.health": "Health",
    "goodToKnow.other": "Other",
    "goodToKnow.noNotes": "No notes yet. Start by adding important information about this student!",
    
    // Good News
    "goodNews.title": "Good News",
    "goodNews.addNews": "Add Good News",
    "goodNews.noNews": "No good news yet. Start celebrating student achievements!",
    
    // Schools
    "schools.title": "Schools",
    "schools.addSchool": "Add School",
    "schools.schoolName": "School Name",
    "schools.address": "Address",
    "schools.city": "City",
    "schools.country": "Country",
    "schools.noSchools": "No schools yet. Start by adding a school!",
    
    // Courses
    "courses.title": "Courses",
    "courses.addCourse": "Add Course",
    "courses.courseName": "Course Name",
    "courses.courseCode": "Course Code",
    "courses.school": "School",
    "courses.selectSchool": "Select a school",
    "courses.noCourses": "No courses yet. Start by adding a course!",
    
    // Dashboard
    "dashboard.welcome": "Welcome to WTWS",
    "dashboard.subtitle": "Whole Teacher Whole Student",
    "dashboard.quickStats": "Quick Stats",
    "dashboard.totalSchools": "Total Schools",
    "dashboard.totalCourses": "Total Courses",
    "dashboard.totalStudents": "Total Students",
    "dashboard.recentActivity": "Recent Activity",
  },
  fr: {
    // Navigation
    "nav.dashboard": "Tableau de bord",
    "nav.schools": "Écoles",
    "nav.courses": "Cours",
    "nav.students": "Élèves",
    "nav.lessonPlanning": "Planification des leçons",
    "nav.teacherWellness": "Bien-être des enseignants",
    "nav.dataManagement": "Gestion des données",
    
    // Common
    "common.add": "Ajouter",
    "common.edit": "Modifier",
    "common.delete": "Supprimer",
    "common.save": "Enregistrer",
    "common.cancel": "Annuler",
    "common.back": "Retour",
    "common.search": "Rechercher",
    "common.view": "Voir",
    "common.actions": "Actions",
    "common.date": "Date",
    "common.notes": "Notes",
    "common.description": "Description",
    "common.title": "Titre",
    "common.name": "Nom",
    "common.email": "Courriel",
    "common.phone": "Téléphone",
    
    // Students
    "students.title": "Élèves",
    "students.addStudent": "Ajouter un élève",
    "students.editProfile": "Modifier le profil",
    "students.reporting": "Rapports",
    "students.viewDetails": "Voir",
    "students.firstName": "Prénom",
    "students.lastName": "Nom de famille",
    "students.grade": "Année",
    "students.dateOfBirth": "Date de naissance",
    "students.parentName": "Nom du parent",
    "students.parentEmail": "Courriel du parent",
    "students.parentPhone": "Téléphone du parent",
    "students.course": "Cours",
    "students.selectCourse": "Sélectionner un cours",
    "students.noStudents": "Aucun élève pour le moment. Commencez par ajouter un élève!",
    "students.created": "Créé",
    "students.born": "Né",
    "students.notFound": "Élève non trouvé",
    "students.backToStudents": "Retour aux élèves",
    
    // Course Marks
    "courseMarks.title": "Notes de cours",
    "courseMarks.overallGrades": "Notes globales des cours",
    "courseMarks.courseGrade": "Note du cours",
    "courseMarks.noAssignments": "Aucun devoir noté pour le moment",
    "courseMarks.basedOn": "Basé sur",
    "courseMarks.assignment": "devoir",
    "courseMarks.assignments": "devoirs",
    "courseMarks.noCourses": "Aucun cours assigné à cet élève.",
    
    // Assignment Marks
    "marks.title": "Notes des devoirs",
    "marks.addMark": "Ajouter une note",
    "marks.addNewMark": "Ajouter une nouvelle note",
    "marks.assignmentName": "Nom du devoir",
    "marks.mark": "Note",
    "marks.outOf": "Sur",
    "marks.courseAverage": "Moyenne du cours",
    "marks.noMarks": "Aucune note enregistrée. Commencez par ajouter une note!",
    "marks.saveMark": "Enregistrer la note",
    "marks.deleteMark": "Supprimer la note",
    "marks.deleteConfirm": "Êtes-vous sûr de vouloir supprimer cette note?",
    
    // Behaviour
    "behaviour.title": "Comportement",
    "behaviour.addNote": "Ajouter une note de comportement",
    "behaviour.addNewNote": "Ajouter une note de comportement",
    "behaviour.type": "Type",
    "behaviour.positive": "Positif",
    "behaviour.concern": "Préoccupation",
    "behaviour.neutral": "Neutre",
    "behaviour.action": "Action prise",
    "behaviour.actionPlaceholder": "Quelle action a été prise...",
    "behaviour.descriptionPlaceholder": "Décrire le comportement...",
    "behaviour.saveNote": "Enregistrer la note",
    "behaviour.deleteNote": "Supprimer la note",
    "behaviour.deleteConfirm": "Êtes-vous sûr de vouloir supprimer cette note de comportement?",
    "behaviour.noNotes": "Aucune note de comportement. Commencez par ajouter une note!",
    
    // Good To Know
    "goodToKnow.title": "Bon à savoir",
    "goodToKnow.addNote": "Ajouter une note bon à savoir",
    "goodToKnow.category": "Catégorie",
    "goodToKnow.learningStyle": "Style d'apprentissage",
    "goodToKnow.interest": "Intérêt",
    "goodToKnow.family": "Famille",
    "goodToKnow.health": "Santé",
    "goodToKnow.other": "Autre",
    "goodToKnow.noNotes": "Aucune note pour le moment. Commencez par ajouter des informations importantes sur cet élève!",
    
    // Good News
    "goodNews.title": "Bonnes nouvelles",
    "goodNews.addNews": "Ajouter une bonne nouvelle",
    "goodNews.noNews": "Aucune bonne nouvelle pour le moment. Commencez à célébrer les réussites des élèves!",
    
    // Schools
    "schools.title": "Écoles",
    "schools.addSchool": "Ajouter une école",
    "schools.schoolName": "Nom de l'école",
    "schools.address": "Adresse",
    "schools.city": "Ville",
    "schools.country": "Pays",
    "schools.noSchools": "Aucune école pour le moment. Commencez par ajouter une école!",
    
    // Courses
    "courses.title": "Cours",
    "courses.addCourse": "Ajouter un cours",
    "courses.courseName": "Nom du cours",
    "courses.courseCode": "Code du cours",
    "courses.school": "École",
    "courses.selectSchool": "Sélectionner une école",
    "courses.noCourses": "Aucun cours pour le moment. Commencez par ajouter un cours!",
    
    // Dashboard
    "dashboard.welcome": "Bienvenue à WTWS",
    "dashboard.subtitle": "Enseignant complet, élève complet",
    "dashboard.quickStats": "Statistiques rapides",
    "dashboard.totalSchools": "Total des écoles",
    "dashboard.totalCourses": "Total des cours",
    "dashboard.totalStudents": "Total des élèves",
    "dashboard.recentActivity": "Activité récente",
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useLocalStorage<Language>("appLanguage", "en");

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
