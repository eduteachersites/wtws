import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Student,
  Course,
  ConversationNote,
  ObservationNote,
  ProductionNote,
  DevelopmentNote,
  GradeNote,
  AssignmentNote,
} from "@/types";
import {
  useStudents,
  useCourses,
  useConversationNotes,
  useObservationNotes,
  useProductionNotes,
  useDevelopmentNotes,
  useGradeNotes,
  useAssignmentNotes,
} from "@/hooks/useLocalStorage";
import {
  ArrowLeft,
  User,
  PlusCircle,
  MessageCircle,
  Edit,
  Trash2,
  Eye,
  FileText,
  TrendingUp,
  Award,
  ClipboardList,
} from "lucide-react";

const StudentCourseNotes = () => {
  const { studentId, courseId } = useParams<{
    studentId: string;
    courseId: string;
  }>();
  const navigate = useNavigate();

  const [students] = useStudents();
  const [courses] = useCourses();
  const [conversationNotes, setConversationNotes] = useConversationNotes();
  const [observationNotes, setObservationNotes] = useObservationNotes();
  const [productionNotes, setProductionNotes] = useProductionNotes();
  const [developmentNotes, setDevelopmentNotes] = useDevelopmentNotes();
  const [gradeNotes, setGradeNotes] = useGradeNotes();
  const [assignmentNotes, setAssignmentNotes] = useAssignmentNotes();

  const [isConversationDialogOpen, setIsConversationDialogOpen] =
    useState(false);
  const [editingConversation, setEditingConversation] =
    useState<ConversationNote | null>(null);
  const [isObservationDialogOpen, setIsObservationDialogOpen] = useState(false);
  const [editingObservation, setEditingObservation] =
    useState<ObservationNote | null>(null);
  const [isProductionDialogOpen, setIsProductionDialogOpen] = useState(false);
  const [editingProduction, setEditingProduction] =
    useState<ProductionNote | null>(null);
  const [isDevelopmentDialogOpen, setIsDevelopmentDialogOpen] = useState(false);
  const [editingDevelopment, setEditingDevelopment] =
    useState<DevelopmentNote | null>(null);
  const [isGradeDialogOpen, setIsGradeDialogOpen] = useState(false);
  const [editingGrade, setEditingGrade] = useState<GradeNote | null>(null);
  const [isAssignmentDialogOpen, setIsAssignmentDialogOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] =
    useState<AssignmentNote | null>(null);

  const [conversationFormData, setConversationFormData] = useState({
    date: "",
    topic: "",
    summary: "",
    outcome: "",
    followUp: "",
  });

  const [observationFormData, setObservationFormData] = useState({
    date: "",
    type: "academic" as const,
    observation: "",
    context: "",
    followUp: "",
  });

  const [productionFormData, setProductionFormData] = useState({
    date: "",
    title: "",
    description: "",
    workType: "assignment" as const,
    quality: "satisfactory" as const,
    notes: "",
  });

  const [developmentFormData, setDevelopmentFormData] = useState({
    date: "",
    area: "academic" as const,
    milestone: "",
    description: "",
    progress: "moderate" as const,
    nextSteps: "",
  });

  const [gradeFormData, setGradeFormData] = useState({
    date: "",
    assignmentTitle: "",
    grade: "",
    maxPoints: "",
    earnedPoints: "",
    feedback: "",
    improvementAreas: "",
  });

  const [assignmentFormData, setAssignmentFormData] = useState({
    date: "",
    assignmentTitle: "",
    dueDate: "",
    status: "assigned" as const,
    notes: "",
    submissionDate: "",
  });

  // Find the student and course
  const student = students.find((s: Student) => s.id === studentId);
  const course = courses.find((c: Course) => c.id === courseId);

  const resetConversationForm = () => {
    setConversationFormData({
      date: "",
      topic: "",
      summary: "",
      outcome: "",
      followUp: "",
    });
    setEditingConversation(null);
  };

  const resetObservationForm = () => {
    setObservationFormData({
      date: "",
      type: "academic",
      observation: "",
      context: "",
      followUp: "",
    });
    setEditingObservation(null);
  };

  const resetProductionForm = () => {
    setProductionFormData({
      date: "",
      title: "",
      description: "",
      workType: "assignment",
      quality: "satisfactory",
      notes: "",
    });
    setEditingProduction(null);
  };

  const resetDevelopmentForm = () => {
    setDevelopmentFormData({
      date: "",
      area: "academic",
      milestone: "",
      description: "",
      progress: "moderate",
      nextSteps: "",
    });
    setEditingDevelopment(null);
  };

  const resetGradeForm = () => {
    setGradeFormData({
      date: "",
      assignmentTitle: "",
      grade: "",
      maxPoints: "",
      earnedPoints: "",
      feedback: "",
      improvementAreas: "",
    });
    setEditingGrade(null);
  };

  const resetAssignmentForm = () => {
    setAssignmentFormData({
      date: "",
      assignmentTitle: "",
      dueDate: "",
      status: "assigned",
      notes: "",
      submissionDate: "",
    });
    setEditingAssignment(null);
  };

  const handleConversationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingConversation) {
      const updatedNote: ConversationNote = {
        ...editingConversation,
        ...conversationFormData,
        updatedAt: new Date().toISOString(),
      };
      setConversationNotes(
        conversationNotes.map((note: ConversationNote) =>
          note.id === editingConversation.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: ConversationNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...conversationFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setConversationNotes([...conversationNotes, newNote]);
    }

    resetConversationForm();
    setIsConversationDialogOpen(false);
  };

  const handleEditConversation = (note: ConversationNote) => {
    setEditingConversation(note);
    setConversationFormData({
      date: note.date,
      topic: note.topic,
      summary: note.summary,
      outcome: note.outcome || "",
      followUp: note.followUp || "",
    });
    setIsConversationDialogOpen(true);
  };

  const handleDeleteConversation = (id: string) => {
    if (confirm("Are you sure you want to delete this conversation note?")) {
      setConversationNotes(
        conversationNotes.filter((note: ConversationNote) => note.id !== id),
      );
    }
  };

  const handleObservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingObservation) {
      const updatedNote: ObservationNote = {
        ...editingObservation,
        ...observationFormData,
        updatedAt: new Date().toISOString(),
      };
      setObservationNotes(
        observationNotes.map((note: ObservationNote) =>
          note.id === editingObservation.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: ObservationNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...observationFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setObservationNotes([...observationNotes, newNote]);
    }

    resetObservationForm();
    setIsObservationDialogOpen(false);
  };

  const handleEditObservation = (note: ObservationNote) => {
    setEditingObservation(note);
    setObservationFormData({
      date: note.date,
      type: note.type,
      observation: note.observation,
      context: note.context,
      followUp: note.followUp || "",
    });
    setIsObservationDialogOpen(true);
  };

  const handleDeleteObservation = (id: string) => {
    if (confirm("Are you sure you want to delete this observation note?")) {
      setObservationNotes(
        observationNotes.filter((note: ObservationNote) => note.id !== id),
      );
    }
  };

  const handleProductionSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingProduction) {
      const updatedNote: ProductionNote = {
        ...editingProduction,
        ...productionFormData,
        maxPoints: productionFormData.maxPoints
          ? Number(productionFormData.maxPoints)
          : undefined,
        earnedPoints: productionFormData.earnedPoints
          ? Number(productionFormData.earnedPoints)
          : undefined,
        updatedAt: new Date().toISOString(),
      };
      setProductionNotes(
        productionNotes.map((note: ProductionNote) =>
          note.id === editingProduction.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: ProductionNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...productionFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProductionNotes([...productionNotes, newNote]);
    }

    resetProductionForm();
    setIsProductionDialogOpen(false);
  };

  const handleEditProduction = (note: ProductionNote) => {
    setEditingProduction(note);
    setProductionFormData({
      date: note.date,
      title: note.title,
      description: note.description,
      workType: note.workType,
      quality: note.quality,
      notes: note.notes || "",
    });
    setIsProductionDialogOpen(true);
  };

  const handleDeleteProduction = (id: string) => {
    if (confirm("Are you sure you want to delete this production note?")) {
      setProductionNotes(
        productionNotes.filter((note: ProductionNote) => note.id !== id),
      );
    }
  };

  const handleDevelopmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingDevelopment) {
      const updatedNote: DevelopmentNote = {
        ...editingDevelopment,
        ...developmentFormData,
        updatedAt: new Date().toISOString(),
      };
      setDevelopmentNotes(
        developmentNotes.map((note: DevelopmentNote) =>
          note.id === editingDevelopment.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: DevelopmentNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...developmentFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setDevelopmentNotes([...developmentNotes, newNote]);
    }

    resetDevelopmentForm();
    setIsDevelopmentDialogOpen(false);
  };

  const handleEditDevelopment = (note: DevelopmentNote) => {
    setEditingDevelopment(note);
    setDevelopmentFormData({
      date: note.date,
      area: note.area,
      milestone: note.milestone,
      description: note.description,
      progress: note.progress,
      nextSteps: note.nextSteps || "",
    });
    setIsDevelopmentDialogOpen(true);
  };

  const handleDeleteDevelopment = (id: string) => {
    if (confirm("Are you sure you want to delete this development note?")) {
      setDevelopmentNotes(
        developmentNotes.filter((note: DevelopmentNote) => note.id !== id),
      );
    }
  };

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingGrade) {
      const updatedNote: GradeNote = {
        ...editingGrade,
        ...gradeFormData,
        maxPoints: gradeFormData.maxPoints
          ? Number(gradeFormData.maxPoints)
          : undefined,
        earnedPoints: gradeFormData.earnedPoints
          ? Number(gradeFormData.earnedPoints)
          : undefined,
        updatedAt: new Date().toISOString(),
      };
      setGradeNotes(
        gradeNotes.map((note: GradeNote) =>
          note.id === editingGrade.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: GradeNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...gradeFormData,
        maxPoints: gradeFormData.maxPoints
          ? Number(gradeFormData.maxPoints)
          : undefined,
        earnedPoints: gradeFormData.earnedPoints
          ? Number(gradeFormData.earnedPoints)
          : undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setGradeNotes([...gradeNotes, newNote]);
    }

    resetGradeForm();
    setIsGradeDialogOpen(false);
  };

  const handleEditGrade = (note: GradeNote) => {
    setEditingGrade(note);
    setGradeFormData({
      date: note.date,
      assignmentTitle: note.assignmentTitle,
      grade: note.grade,
      maxPoints: note.maxPoints?.toString() || "",
      earnedPoints: note.earnedPoints?.toString() || "",
      feedback: note.feedback || "",
      improvementAreas: note.improvementAreas || "",
    });
    setIsGradeDialogOpen(true);
  };

  const handleDeleteGrade = (id: string) => {
    if (confirm("Are you sure you want to delete this grade note?")) {
      setGradeNotes(gradeNotes.filter((note: GradeNote) => note.id !== id));
    }
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingAssignment) {
      const updatedNote: AssignmentNote = {
        ...editingAssignment,
        ...assignmentFormData,
        updatedAt: new Date().toISOString(),
      };
      setAssignmentNotes(
        assignmentNotes.map((note: AssignmentNote) =>
          note.id === editingAssignment.id ? updatedNote : note,
        ),
      );
    } else {
      const newNote: AssignmentNote = {
        id: Date.now().toString(),
        studentId: studentId!,
        studentName: `${student!.firstName} ${student!.lastName}`,
        courseId: courseId!,
        courseName: course!.title,
        ...assignmentFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setAssignmentNotes([...assignmentNotes, newNote]);
    }

    resetAssignmentForm();
    setIsAssignmentDialogOpen(false);
  };

  const handleEditAssignment = (note: AssignmentNote) => {
    setEditingAssignment(note);
    setAssignmentFormData({
      date: note.date,
      assignmentTitle: note.assignmentTitle,
      dueDate: note.dueDate,
      status: note.status,
      notes: note.notes || "",
      submissionDate: note.submissionDate || "",
    });
    setIsAssignmentDialogOpen(true);
  };

  const handleDeleteAssignment = (id: string) => {
    if (confirm("Are you sure you want to delete this assignment note?")) {
      setAssignmentNotes(
        assignmentNotes.filter((note: AssignmentNote) => note.id !== id),
      );
    }
  };

  // Filter conversation notes for this student and course
  const studentConversationNotes = conversationNotes.filter(
    (note: ConversationNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  // Filter observation notes for this student and course
  const studentObservationNotes = observationNotes.filter(
    (note: ObservationNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  // Filter production notes for this student and course
  const studentProductionNotes = productionNotes.filter(
    (note: ProductionNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  // Filter development notes for this student and course
  const studentDevelopmentNotes = developmentNotes.filter(
    (note: DevelopmentNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  // Filter grade notes for this student and course
  const studentGradeNotes = gradeNotes.filter(
    (note: GradeNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  // Filter assignment notes for this student and course
  const studentAssignmentNotes = assignmentNotes.filter(
    (note: AssignmentNote) =>
      note.studentId === studentId && note.courseId === courseId,
  );

  if (!student || !course) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm w-full">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Student or Course Not Found
          </h1>
          <Button
            onClick={() => navigate("/students")}
            className="bg-[#1877F2] hover:bg-[#166FE5] text-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Students
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Button
            variant="ghost"
            onClick={() => navigate("/students")}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
              Course Activity for {student.firstName} {student.lastName}
            </h1>
            <p className="text-gray-600">
              Course-specific notes and tracking for {course.title}
            </p>
          </div>
        </div>
      </div>

      {/* Student and Course Info */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center">
            <User className="mr-2 h-5 w-5 text-[#1877F2]" />
            Student Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <Label>Student</Label>
              <p className="text-gray-600">
                {student.firstName} {student.lastName}
              </p>
            </div>
            <div>
              <Label>Grade</Label>
              <p className="text-gray-600">{student.grade}</p>
            </div>
            <div>
              <Label>Course</Label>
              <p className="text-gray-600">{course.title}</p>
            </div>
            <div>
              <Label>Subject</Label>
              <p className="text-gray-600">{course.subject}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for different note types */}
      <Tabs defaultValue="conversations" className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="conversations">Conversations</TabsTrigger>
          <TabsTrigger value="observations">Observations</TabsTrigger>
          <TabsTrigger value="production">Production</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="assignments">Assignments</TabsTrigger>
          <TabsTrigger value="grades">Grades</TabsTrigger>
        </TabsList>

        <TabsContent value="conversations" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Conversation Notes
            </h2>
            <Dialog
              open={isConversationDialogOpen}
              onOpenChange={setIsConversationDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetConversationForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Conversation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingConversation
                      ? "Edit Conversation Note"
                      : "Add New Conversation Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Record details about your conversation with{" "}
                    {student.firstName} {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleConversationSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="conversationDate">Date *</Label>
                      <Input
                        id="conversationDate"
                        type="date"
                        value={conversationFormData.date}
                        onChange={(e) =>
                          setConversationFormData({
                            ...conversationFormData,
                            date: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="conversationTopic">Topic *</Label>
                      <Input
                        id="conversationTopic"
                        value={conversationFormData.topic}
                        onChange={(e) =>
                          setConversationFormData({
                            ...conversationFormData,
                            topic: e.target.value,
                          })
                        }
                        required
                        placeholder="Academic progress, behavior, etc."
                      />
                    </div>
                    <div>
                      <Label htmlFor="conversationSummary">Summary *</Label>
                      <Textarea
                        id="conversationSummary"
                        value={conversationFormData.summary}
                        onChange={(e) =>
                          setConversationFormData({
                            ...conversationFormData,
                            summary: e.target.value,
                          })
                        }
                        required
                        placeholder="What was discussed during the conversation..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="conversationOutcome">Outcome</Label>
                      <Textarea
                        id="conversationOutcome"
                        value={conversationFormData.outcome}
                        onChange={(e) =>
                          setConversationFormData({
                            ...conversationFormData,
                            outcome: e.target.value,
                          })
                        }
                        placeholder="What was the result or resolution..."
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="conversationFollowUp">Follow Up</Label>
                      <Textarea
                        id="conversationFollowUp"
                        value={conversationFormData.followUp}
                        onChange={(e) =>
                          setConversationFormData({
                            ...conversationFormData,
                            followUp: e.target.value,
                          })
                        }
                        placeholder="Any follow-up actions needed..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsConversationDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingConversation ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentConversationNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <MessageCircle className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No conversation notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start recording conversations with {student.firstName}
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsConversationDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Note
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentConversationNotes.map((note: ConversationNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <MessageCircle className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.topic}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditConversation(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteConversation(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Summary:</span>
                        <p className="text-gray-600 mt-1">{note.summary}</p>
                      </div>
                      {note.outcome && (
                        <div>
                          <span className="font-medium">Outcome:</span>
                          <p className="text-gray-600 mt-1">{note.outcome}</p>
                        </div>
                      )}
                      {note.followUp && (
                        <div>
                          <span className="font-medium">Follow Up:</span>
                          <p className="text-gray-600 mt-1">{note.followUp}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="observations" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Observation Notes
            </h2>
            <Dialog
              open={isObservationDialogOpen}
              onOpenChange={setIsObservationDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetObservationForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Observation
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingObservation
                      ? "Edit Observation Note"
                      : "Add New Observation Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Record observations about {student.firstName}{" "}
                    {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleObservationSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="observationDate">Date *</Label>
                        <Input
                          id="observationDate"
                          type="date"
                          value={observationFormData.date}
                          onChange={(e) =>
                            setObservationFormData({
                              ...observationFormData,
                              date: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="observationType">Type *</Label>
                        <Select
                          value={observationFormData.type}
                          onValueChange={(value: any) =>
                            setObservationFormData({
                              ...observationFormData,
                              type: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="academic">Academic</SelectItem>
                            <SelectItem value="behavioral">
                              Behavioral
                            </SelectItem>
                            <SelectItem value="social">Social</SelectItem>
                            <SelectItem value="emotional">Emotional</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="observationObservation">
                        Observation *
                      </Label>
                      <Textarea
                        id="observationObservation"
                        value={observationFormData.observation}
                        onChange={(e) =>
                          setObservationFormData({
                            ...observationFormData,
                            observation: e.target.value,
                          })
                        }
                        required
                        placeholder="What did you observe about the student..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="observationContext">Context *</Label>
                      <Textarea
                        id="observationContext"
                        value={observationFormData.context}
                        onChange={(e) =>
                          setObservationFormData({
                            ...observationFormData,
                            context: e.target.value,
                          })
                        }
                        required
                        placeholder="What was happening when you made this observation..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="observationFollowUp">Follow Up</Label>
                      <Textarea
                        id="observationFollowUp"
                        value={observationFormData.followUp}
                        onChange={(e) =>
                          setObservationFormData({
                            ...observationFormData,
                            followUp: e.target.value,
                          })
                        }
                        placeholder="Any follow-up actions needed..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsObservationDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingObservation ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentObservationNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Eye className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No observation notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start recording observations about {student.firstName}
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsObservationDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Observation
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentObservationNotes.map((note: ObservationNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Eye className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.type.charAt(0).toUpperCase() + note.type.slice(1)}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditObservation(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteObservation(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Observation:</span>
                        <p className="text-gray-600 mt-1">{note.observation}</p>
                      </div>
                      <div>
                        <span className="font-medium">Context:</span>
                        <p className="text-gray-600 mt-1">{note.context}</p>
                      </div>
                      {note.followUp && (
                        <div>
                          <span className="font-medium">Follow Up:</span>
                          <p className="text-gray-600 mt-1">{note.followUp}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="production" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Production Notes
            </h2>
            <Dialog
              open={isProductionDialogOpen}
              onOpenChange={setIsProductionDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetProductionForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Production Note
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduction
                      ? "Edit Production Note"
                      : "Add New Production Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Record student work and production for {student.firstName}{" "}
                    {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleProductionSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="productionDate">Date *</Label>
                        <Input
                          id="productionDate"
                          type="date"
                          value={productionFormData.date}
                          onChange={(e) =>
                            setProductionFormData({
                              ...productionFormData,
                              date: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="productionWorkType">Work Type *</Label>
                        <Select
                          value={productionFormData.workType}
                          onValueChange={(value: any) =>
                            setProductionFormData({
                              ...productionFormData,
                              workType: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="assignment">
                              Assignment
                            </SelectItem>
                            <SelectItem value="project">Project</SelectItem>
                            <SelectItem value="presentation">
                              Presentation
                            </SelectItem>
                            <SelectItem value="artwork">Artwork</SelectItem>
                            <SelectItem value="writing">Writing</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="productionTitle">Title *</Label>
                      <Input
                        id="productionTitle"
                        value={productionFormData.title}
                        onChange={(e) =>
                          setProductionFormData({
                            ...productionFormData,
                            title: e.target.value,
                          })
                        }
                        required
                        placeholder="Name of the work or assignment"
                      />
                    </div>
                    <div>
                      <Label htmlFor="productionDescription">
                        Description *
                      </Label>
                      <Textarea
                        id="productionDescription"
                        value={productionFormData.description}
                        onChange={(e) =>
                          setProductionFormData({
                            ...productionFormData,
                            description: e.target.value,
                          })
                        }
                        required
                        placeholder="Describe the student's work..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="productionQuality">Quality *</Label>
                      <Select
                        value={productionFormData.quality}
                        onValueChange={(value: any) =>
                          setProductionFormData({
                            ...productionFormData,
                            quality: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="excellent">Excellent</SelectItem>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="satisfactory">
                            Satisfactory
                          </SelectItem>
                          <SelectItem value="needs-improvement">
                            Needs Improvement
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="productionNotes">Additional Notes</Label>
                      <Textarea
                        id="productionNotes"
                        value={productionFormData.notes}
                        onChange={(e) =>
                          setProductionFormData({
                            ...productionFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Any additional observations or notes..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsProductionDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingProduction ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentProductionNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No production notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start recording {student.firstName}'s work and production
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsProductionDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Note
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentProductionNotes.map((note: ProductionNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <FileText className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.title}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditProduction(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteProduction(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span>{" "}
                        {note.workType.charAt(0).toUpperCase() +
                          note.workType.slice(1)}
                      </div>
                      <div>
                        <span className="font-medium">Quality:</span>{" "}
                        {note.quality.charAt(0).toUpperCase() +
                          note.quality.slice(1)}
                      </div>
                      <div>
                        <span className="font-medium">Description:</span>
                        <p className="text-gray-600 mt-1">{note.description}</p>
                      </div>
                      {note.notes && (
                        <div>
                          <span className="font-medium">Notes:</span>
                          <p className="text-gray-600 mt-1">{note.notes}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="development" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Development Notes
            </h2>
            <Dialog
              open={isDevelopmentDialogOpen}
              onOpenChange={setIsDevelopmentDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetDevelopmentForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Development Note
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingDevelopment
                      ? "Edit Development Note"
                      : "Add New Development Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Track development milestones for {student.firstName}{" "}
                    {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleDevelopmentSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="developmentDate">Date *</Label>
                        <Input
                          id="developmentDate"
                          type="date"
                          value={developmentFormData.date}
                          onChange={(e) =>
                            setDevelopmentFormData({
                              ...developmentFormData,
                              date: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="developmentArea">Area *</Label>
                        <Select
                          value={developmentFormData.area}
                          onValueChange={(value: any) =>
                            setDevelopmentFormData({
                              ...developmentFormData,
                              area: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="academic">Academic</SelectItem>
                            <SelectItem value="social">Social</SelectItem>
                            <SelectItem value="emotional">Emotional</SelectItem>
                            <SelectItem value="physical">Physical</SelectItem>
                            <SelectItem value="creative">Creative</SelectItem>
                            <SelectItem value="leadership">
                              Leadership
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="developmentMilestone">Milestone *</Label>
                      <Input
                        id="developmentMilestone"
                        value={developmentFormData.milestone}
                        onChange={(e) =>
                          setDevelopmentFormData({
                            ...developmentFormData,
                            milestone: e.target.value,
                          })
                        }
                        required
                        placeholder="What milestone was reached?"
                      />
                    </div>
                    <div>
                      <Label htmlFor="developmentDescription">
                        Description *
                      </Label>
                      <Textarea
                        id="developmentDescription"
                        value={developmentFormData.description}
                        onChange={(e) =>
                          setDevelopmentFormData({
                            ...developmentFormData,
                            description: e.target.value,
                          })
                        }
                        required
                        placeholder="Describe the development or milestone..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="developmentProgress">Progress *</Label>
                      <Select
                        value={developmentFormData.progress}
                        onValueChange={(value: any) =>
                          setDevelopmentFormData({
                            ...developmentFormData,
                            progress: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="significant">
                            Significant
                          </SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="minimal">Minimal</SelectItem>
                          <SelectItem value="regression">Regression</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="developmentNextSteps">Next Steps</Label>
                      <Textarea
                        id="developmentNextSteps"
                        value={developmentFormData.nextSteps}
                        onChange={(e) =>
                          setDevelopmentFormData({
                            ...developmentFormData,
                            nextSteps: e.target.value,
                          })
                        }
                        placeholder="What are the next steps for development..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsDevelopmentDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingDevelopment ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentDevelopmentNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <TrendingUp className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No development notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start tracking {student.firstName}'s development milestones
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsDevelopmentDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Note
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentDevelopmentNotes.map((note: DevelopmentNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <TrendingUp className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.milestone}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditDevelopment(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteDevelopment(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Area:</span>{" "}
                        {note.area.charAt(0).toUpperCase() + note.area.slice(1)}
                      </div>
                      <div>
                        <span className="font-medium">Progress:</span>{" "}
                        {note.progress.charAt(0).toUpperCase() +
                          note.progress.slice(1)}
                      </div>
                      <div>
                        <span className="font-medium">Description:</span>
                        <p className="text-gray-600 mt-1">{note.description}</p>
                      </div>
                      {note.nextSteps && (
                        <div>
                          <span className="font-medium">Next Steps:</span>
                          <p className="text-gray-600 mt-1">{note.nextSteps}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="grades" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Grade Notes</h2>
            <Dialog
              open={isGradeDialogOpen}
              onOpenChange={setIsGradeDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetGradeForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Grade Note
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingGrade ? "Edit Grade Note" : "Add New Grade Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Record grade information for {student.firstName}{" "}
                    {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleGradeSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="gradeDate">Date *</Label>
                        <Input
                          id="gradeDate"
                          type="date"
                          value={gradeFormData.date}
                          onChange={(e) =>
                            setGradeFormData({
                              ...gradeFormData,
                              date: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="gradeGrade">Grade *</Label>
                        <Input
                          id="gradeGrade"
                          value={gradeFormData.grade}
                          onChange={(e) =>
                            setGradeFormData({
                              ...gradeFormData,
                              grade: e.target.value,
                            })
                          }
                          required
                          placeholder="A, B+, 85%, etc."
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="gradeAssignmentTitle">
                        Assignment Title *
                      </Label>
                      <Input
                        id="gradeAssignmentTitle"
                        value={gradeFormData.assignmentTitle}
                        onChange={(e) =>
                          setGradeFormData({
                            ...gradeFormData,
                            assignmentTitle: e.target.value,
                          })
                        }
                        required
                        placeholder="Name of the assignment or test"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="gradeMaxPoints">Max Points</Label>
                        <Input
                          id="gradeMaxPoints"
                          type="number"
                          value={gradeFormData.maxPoints}
                          onChange={(e) =>
                            setGradeFormData({
                              ...gradeFormData,
                              maxPoints: e.target.value,
                            })
                          }
                          placeholder="100"
                        />
                      </div>
                      <div>
                        <Label htmlFor="gradeEarnedPoints">Earned Points</Label>
                        <Input
                          id="gradeEarnedPoints"
                          type="number"
                          value={gradeFormData.earnedPoints}
                          onChange={(e) =>
                            setGradeFormData({
                              ...gradeFormData,
                              earnedPoints: e.target.value,
                            })
                          }
                          placeholder="85"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="gradeFeedback">Feedback</Label>
                      <Textarea
                        id="gradeFeedback"
                        value={gradeFormData.feedback}
                        onChange={(e) =>
                          setGradeFormData({
                            ...gradeFormData,
                            feedback: e.target.value,
                          })
                        }
                        placeholder="Positive feedback and comments..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="gradeImprovementAreas">
                        Improvement Areas
                      </Label>
                      <Textarea
                        id="gradeImprovementAreas"
                        value={gradeFormData.improvementAreas}
                        onChange={(e) =>
                          setGradeFormData({
                            ...gradeFormData,
                            improvementAreas: e.target.value,
                          })
                        }
                        placeholder="Areas where the student can improve..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsGradeDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingGrade ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentGradeNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Award className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No grade notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start recording grades for {student.firstName}
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsGradeDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Grade
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentGradeNotes.map((note: GradeNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Award className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.grade}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditGrade(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteGrade(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Assignment:</span>{" "}
                        {note.assignmentTitle}
                      </div>
                      {(note.maxPoints || note.earnedPoints) && (
                        <div>
                          <span className="font-medium">Points:</span>{" "}
                          {note.earnedPoints || 0} / {note.maxPoints || 0}
                        </div>
                      )}
                      {note.feedback && (
                        <div>
                          <span className="font-medium">Feedback:</span>
                          <p className="text-gray-600 mt-1">{note.feedback}</p>
                        </div>
                      )}
                      {note.improvementAreas && (
                        <div>
                          <span className="font-medium">
                            Improvement Areas:
                          </span>
                          <p className="text-gray-600 mt-1">
                            {note.improvementAreas}
                          </p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="assignments" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Assignment Notes
            </h2>
            <Dialog
              open={isAssignmentDialogOpen}
              onOpenChange={setIsAssignmentDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetAssignmentForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Assignment Note
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingAssignment
                      ? "Edit Assignment Note"
                      : "Add New Assignment Note"}
                  </DialogTitle>
                  <DialogDescription>
                    Track assignment progress for {student.firstName}{" "}
                    {student.lastName}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAssignmentSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="assignmentDate">Date *</Label>
                        <Input
                          id="assignmentDate"
                          type="date"
                          value={assignmentFormData.date}
                          onChange={(e) =>
                            setAssignmentFormData({
                              ...assignmentFormData,
                              date: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="assignmentDueDate">Due Date *</Label>
                        <Input
                          id="assignmentDueDate"
                          type="date"
                          value={assignmentFormData.dueDate}
                          onChange={(e) =>
                            setAssignmentFormData({
                              ...assignmentFormData,
                              dueDate: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="assignmentTitle">
                        Assignment Title *
                      </Label>
                      <Input
                        id="assignmentTitle"
                        value={assignmentFormData.assignmentTitle}
                        onChange={(e) =>
                          setAssignmentFormData({
                            ...assignmentFormData,
                            assignmentTitle: e.target.value,
                          })
                        }
                        required
                        placeholder="Name of the assignment"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="assignmentStatus">Status *</Label>
                        <Select
                          value={assignmentFormData.status}
                          onValueChange={(value: any) =>
                            setAssignmentFormData({
                              ...assignmentFormData,
                              status: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="assigned">Assigned</SelectItem>
                            <SelectItem value="in-progress">
                              In Progress
                            </SelectItem>
                            <SelectItem value="submitted">Submitted</SelectItem>
                            <SelectItem value="late">Late</SelectItem>
                            <SelectItem value="missing">Missing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="assignmentSubmissionDate">
                          Submission Date
                        </Label>
                        <Input
                          id="assignmentSubmissionDate"
                          type="date"
                          value={assignmentFormData.submissionDate}
                          onChange={(e) =>
                            setAssignmentFormData({
                              ...assignmentFormData,
                              submissionDate: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="assignmentNotes">Notes</Label>
                      <Textarea
                        id="assignmentNotes"
                        value={assignmentFormData.notes}
                        onChange={(e) =>
                          setAssignmentFormData({
                            ...assignmentFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Additional notes about the assignment..."
                        rows={3}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAssignmentDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingAssignment ? "Update Note" : "Add Note"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {studentAssignmentNotes.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <ClipboardList className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No assignment notes yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start tracking assignments for {student.firstName}
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsAssignmentDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Assignment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {studentAssignmentNotes.map((note: AssignmentNote) => (
                <Card
                  key={note.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <ClipboardList className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {note.assignmentTitle}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditAssignment(note)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteAssignment(note.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Date:</span>{" "}
                        {new Date(note.date).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Due Date:</span>{" "}
                        {new Date(note.dueDate).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="font-medium">Status:</span>{" "}
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            note.status === "submitted"
                              ? "bg-green-100 text-green-800"
                              : note.status === "late"
                                ? "bg-red-100 text-red-800"
                                : note.status === "missing"
                                  ? "bg-red-100 text-red-800"
                                  : note.status === "in-progress"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-blue-100 text-blue-800"
                          }`}
                        >
                          {note.status.charAt(0).toUpperCase() +
                            note.status.slice(1)}
                        </span>
                      </div>
                      {note.submissionDate && (
                        <div>
                          <span className="font-medium">Submitted:</span>{" "}
                          {new Date(note.submissionDate).toLocaleDateString()}
                        </div>
                      )}
                      {note.notes && (
                        <div>
                          <span className="font-medium">Notes:</span>
                          <p className="text-gray-600 mt-1">{note.notes}</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentCourseNotes;
