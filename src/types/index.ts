export interface School {
  id: string;
  name: string;
  principalName: string;
  practicumTeacher?: string;
  practicumSupervisor?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  schoolId: string;
  schoolName: string;
  subject: string;
  grade: string;
  semester: string;
  startDate: string;
  endDate: string;
  meetingDays: string[];
  classTime?: string; // renamed from meetingTime
  classroom?: string;
  maxStudents?: number;
  credits?: number;
  notes?: string;
  enrolledStudents?: string[]; // Array of student IDs
  createdAt: string;
  updatedAt: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate: string;
  maxPoints: number;
  type: "homework" | "quiz" | "test" | "project" | "participation";
  createdAt: string;
  updatedAt: string;
}

export interface Grade {
  id: string;
  studentId: string;
  assignmentId: string;
  points: number;
  feedback?: string;
  submittedAt?: string;
  gradedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface LessonPlan {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  date: string;
  duration: number; // in minutes
  objectives: string[];
  materials: string[];
  activities: {
    name: string;
    duration: number;
    description: string;
  }[];
  assessment: string;
  homework?: string;
  notes?: string;
  standards?: string[];
  differentiation?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Communication {
  id: string;
  date: string;
  type: "email" | "phone" | "in-person" | "text" | "video-call" | "letter";
  contactType: "parent" | "student" | "guardian" | "family";
  contactName: string;
  studentId?: string;
  studentName?: string;
  subject: string;
  summary: string;
  outcome?: string;
  followUp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MotivationalContent {
  day: number;
  type: "Motivational Quote" | "Pedagogical Insight" | "Child Development Tip";
  text: string;
  author?: string;
}

export interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  grade: string;
  studentId: string;
  courseId: string;
  courseName: string;
  schoolId: string;
  schoolName: string;
  parentName?: string;
  parentEmail?: string;
  parentPhone?: string;
  address?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
  medicalNotes?: string;
  behaviorNotes?: string;
  academicNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Form {
  id: string;
  schoolId: string;
  schoolName: string;
  title: string;
  description: string;
  link: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

export interface ConversationNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  topic: string;
  summary: string;
  outcome?: string;
  followUp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ObservationNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  type: "academic" | "behavioral" | "social" | "emotional";
  observation: string;
  context: string;
  followUp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductionNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  title: string;
  description: string;
  workType:
    | "assignment"
    | "project"
    | "presentation"
    | "artwork"
    | "writing"
    | "other";
  quality: "excellent" | "good" | "satisfactory" | "needs-improvement";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DevelopmentNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  area:
    | "academic"
    | "social"
    | "emotional"
    | "physical"
    | "creative"
    | "leadership";
  milestone: string;
  description: string;
  progress: "significant" | "moderate" | "minimal" | "regression";
  nextSteps?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GradeNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  assignmentTitle: string;
  grade: string;
  maxPoints?: number;
  earnedPoints?: number;
  feedback?: string;
  improvementAreas?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssignmentNote {
  id: string;
  studentId: string;
  studentName: string;
  courseId: string;
  courseName: string;
  date: string;
  assignmentTitle: string;
  dueDate: string;
  status: "assigned" | "in-progress" | "submitted" | "late" | "missing";
  notes?: string;
  submissionDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Reflection {
  id: string;
  date: string;
  topic: string;
  content: string;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SELLesson {
  id: string;
  date: string;
  topic: string;
  content: string;
  wordCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TransdisciplinaryOpportunity {
  id: string;
  date: string;
  topic: string;
  description: string;
  courseIds: string[];
  courseNames: string[];
  // Lesson plan fields
  objectives?: string[];
  materials?: string[];
  activities?: { name: string; duration: number; description: string }[];
  assessment?: string;
  differentiation?: string;
  homework?: string;
  standards?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UnitSegment {
  id: string;
  name: string;
  content: string;
}

export interface Unit {
  id: string;
  name: string;
  topic: string;
  courseId: string;
  courseName: string;
  segments: UnitSegment[];
  createdAt: string;
  updatedAt: string;
}

export interface UserSettings {
  timezone: string;
}

export interface Event {
  id: string;
  title: string;
  date: string; // Store as YYYY-MM-DD in user's timezone
  type: "school-fair" | "pd-day" | "holiday" | "meeting" | "deadline" | "other";
  description?: string;
  location?: string;
  startTime?: string;
  endTime?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentMark {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  assignmentName: string;
  mark: string;
  maxMark: string;
  percentage: number;
  date: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BehaviourNote {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  date: string;
  type: "positive" | "concern" | "neutral";
  description: string;
  action?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GoodToKnowNote {
  id: string;
  studentId: string;
  date: string;
  category: "learning-style" | "interest" | "family" | "health" | "other";
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface GoodNewsNote {
  id: string;
  studentId: string;
  courseId: string;
  courseName: string;
  date: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface SCO {
  id: string;
  courseId: string;
  courseName: string;
  outcome: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}