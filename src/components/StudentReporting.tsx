import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useStudents, useCourses } from "@/hooks/useLocalStorage";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Student, Course, StudentMark, BehaviourNote, GoodToKnowNote, GoodNewsNote } from "@/types";
import { ArrowLeft, Plus, Trash2, Save, X, Pencil } from "lucide-react";

const StudentReporting = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [students] = useStudents();
  const [courses] = useCourses();
  const [marks, setMarks] = useLocalStorage<StudentMark[]>("studentMarks", []);
  const [behaviourNotes, setBehaviourNotes] = useLocalStorage<BehaviourNote[]>("behaviourNotes", []);
  const [goodToKnowNotes, setGoodToKnowNotes] = useLocalStorage<GoodToKnowNote[]>("goodToKnowNotes", []);
  const [goodNewsNotes, setGoodNewsNotes] = useLocalStorage<GoodNewsNote[]>("goodNewsNotes", []);
  const [neurodiversityNotes, setNeurodiversityNotes] = useLocalStorage<any[]>("neurodiversityNotes", []);
  const [healthNotes, setHealthNotes] = useLocalStorage<any[]>("healthNotes", []);
  // add general notes store
  const [generalNotes, setGeneralNotes] = useLocalStorage<any[]>("studentNotes", []);

  // unify EN/FR storage keys (migrate any legacy FR keys into unified ones)
  useEffect(() => {
    try {
      const mergeKeys = (
        primaryKey: string,
        altKeys: string[],
        current: any[],
        setter: (val: any[]) => void
      ) => {
        let merged = Array.isArray(current) ? [...current] : [];
        // merge from alternative/legacy keys
        for (const k of altKeys) {
          const raw = localStorage.getItem(k);
          if (!raw) continue;
          try {
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) {
              for (const it of arr) {
                if (!merged.find((x: any) => x.id === it.id)) merged.push(it);
              }
              localStorage.removeItem(k);
            }
          } catch {}
        }
        // also merge from possibly stored array or { value: [] }
        const primRaw = localStorage.getItem(primaryKey);
        if (primRaw) {
          try {
            const parsed = JSON.parse(primRaw);
            const arr = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.value) ? parsed.value : []);
            if (Array.isArray(arr)) {
              for (const it of arr) {
                if (!merged.find((x: any) => x.id === it.id)) merged.push(it);
              }
            }
          } catch {}
        }
        setter(merged);
        try { localStorage.setItem(primaryKey, JSON.stringify(merged)); } catch {}
      };

      mergeKeys("behaviourNotes", ["behaviourNotes-fr", "fr.behaviourNotes"], behaviourNotes, setBehaviourNotes);
      mergeKeys("studentMarks", ["studentMarks-fr", "fr.studentMarks"], marks, setMarks);
      mergeKeys("goodToKnowNotes", ["goodToKnowNotes-fr", "fr.goodToKnowNotes"], goodToKnowNotes, setGoodToKnowNotes);
      mergeKeys("goodNewsNotes", ["goodNewsNotes-fr", "fr.goodNewsNotes"], goodNewsNotes, setGoodNewsNotes);
      mergeKeys("neurodiversityNotes", ["neurodiversityNotes-fr", "fr.neurodiversityNotes"], neurodiversityNotes, setNeurodiversityNotes);
      mergeKeys("healthNotes", ["healthNotes-fr", "fr.healthNotes"], healthNotes, setHealthNotes);
      // new: general notes
      mergeKeys("studentNotes", ["studentNotes-fr", "fr.studentNotes"], generalNotes, setGeneralNotes);
    } catch {}
  }, []);

  const student = students.find((s) => s.id === id);

  const [isAddingMark, setIsAddingMark] = useState(false);
  const [isAddingBehaviour, setIsAddingBehaviour] = useState(false);
  const [isAddingGoodToKnow, setIsAddingGoodToKnow] = useState(false);
  const [isAddingGoodNews, setIsAddingGoodNews] = useState(false);
  const [isAddingNeurodiversity, setIsAddingNeurodiversity] = useState(false);
  const [isAddingHealth, setIsAddingHealth] = useState(false);
  // new add state
  const [isAddingNotes, setIsAddingNotes] = useState(false);

  const [markForm, setMarkForm] = useState({
    courseId: "",
    assignmentName: "",
    mark: "",
    maxMark: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const [behaviourForm, setBehaviourForm] = useState({
    courseId: "",
    date: new Date().toISOString().split("T")[0],
    type: "neutral" as "positive" | "concern" | "neutral",
    description: "",
    action: "",
  });

  const [goodToKnowForm, setGoodToKnowForm] = useState({
    date: new Date().toISOString().split("T")[0],
    category: "other" as "learning-style" | "interest" | "family" | "health" | "other",
    title: "",
    description: "",
  });

  const [goodNewsForm, setGoodNewsForm] = useState({
    courseId: "",
    date: new Date().toISOString().split("T")[0],
    title: "",
    description: "",
  });

  const [neurodiversityForm, setNeurodiversityForm] = useState({
    date: new Date().toISOString().split("T")[0],
    title: "",
    description: "",
  });

  const [healthForm, setHealthForm] = useState({
    date: new Date().toISOString().split("T")[0],
    title: "",
    description: "",
  });
  // new general note form
  const [generalNoteForm, setGeneralNoteForm] = useState({
    date: new Date().toISOString().split("T")[0],
    title: "",
    description: "",
  });

  // add editable ids
  const [editingMarkId, setEditingMarkId] = useState<string | null>(null);
  const [editingBehaviourId, setEditingBehaviourId] = useState<string | null>(null);
  const [editingGoodToKnowId, setEditingGoodToKnowId] = useState<string | null>(null);
  const [editingGoodNewsId, setEditingGoodNewsId] = useState<string | null>(null);
  const [editingNeuroId, setEditingNeuroId] = useState<string | null>(null);
  const [editingHealthId, setEditingHealthId] = useState<string | null>(null);
  const [editingGeneralId, setEditingGeneralId] = useState<string | null>(null);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  // helper for generic notes update
  const updateItem = (list: any[], setter: (val: any[]) => void, id: string, patch: any) => {
    const next = (list || []).map((n: any) =>
      n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
    );
    setter(next);
  };
  const updateNeurodiversity = (id: string, patch: any) => updateItem(neurodiversityNotes, setNeurodiversityNotes, id, patch);
  const updateHealth = (id: string, patch: any) => updateItem(healthNotes, setHealthNotes, id, patch);
  const updateGeneral = (id: string, patch: any) => updateItem(generalNotes, setGeneralNotes, id, patch);

  // marks: recalc percentage on edit
  const updateMarkRecalc = (id: string, patch: Partial<StudentMark>) => {
    const next = marks.map((m) => {
      if (m.id === id) {
        const updated: any = { ...m, ...patch };
        const markNum = parseFloat(updated.mark);
        const maxNum = parseFloat(updated.maxMark);
        if (!isNaN(markNum) && !isNaN(maxNum) && maxNum > 0) {
          updated.percentage = Math.round((markNum / maxNum) * 100 * 10) / 10;
        }
        return { ...updated, updatedAt: new Date().toISOString() } as StudentMark;
      }
      return m;
    });
    setMarks(next);
  };

  const updateMark = (id: string, patch: Partial<StudentMark>) => {
    const next = marks.map((m) => (m.id === id ? { ...m, ...patch, updatedAt: new Date().toISOString() } : m));
    setMarks(next);
  };
  const updateBehaviour = (id: string, patch: Partial<BehaviourNote>) => {
    const next = behaviourNotes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n));
    setBehaviourNotes(next);
  };
  const updateGoodToKnow = (id: string, patch: Partial<GoodToKnowNote>) => {
    const next = goodToKnowNotes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n));
    setGoodToKnowNotes(next);
  };
  const updateGoodNews = (id: string, patch: Partial<GoodNewsNote>) => {
    const next = goodNewsNotes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n));
    setGoodNewsNotes(next);
  };

  const clearCourseMarks = (courseId: string) => setMarks(marks.filter((m) => m.courseId !== courseId));

  if (!student) {
    return (
      <div className="max-w-6xl mx-auto bg-white p-8">
        <p>Student not found</p>
        <Button onClick={() => navigate("/students")}>Back to Students</Button>
      </div>
    );
  }

  const studentCourse = courses.find((c) => c.id === student.courseId);
  const studentCourses = studentCourse ? [studentCourse] : [];

  const handleMarkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === markForm.courseId);
    if (!course) return;

    const percentage = (parseFloat(markForm.mark) / parseFloat(markForm.maxMark)) * 100;

    const newMark: StudentMark = {
      id: crypto.randomUUID(),
      studentId: student.id,
      courseId: markForm.courseId,
      courseName: course.title || course.name || "",
      assignmentName: markForm.assignmentName,
      mark: markForm.mark,
      maxMark: markForm.maxMark,
      percentage: Math.round(percentage * 10) / 10,
      date: markForm.date,
      notes: markForm.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setMarks([...marks, newMark]);
    setMarkForm({
      courseId: "",
      assignmentName: "",
      mark: "",
      maxMark: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setIsAddingMark(false);
  };

  const handleBehaviourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === behaviourForm.courseId);
    if (!course) return;

    const newNote: BehaviourNote = {
      id: crypto.randomUUID(),
      studentId: student.id,
      courseId: behaviourForm.courseId,
      courseName: course.title || course.name || "",
      date: behaviourForm.date,
      type: behaviourForm.type,
      description: behaviourForm.description,
      action: behaviourForm.action,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setBehaviourNotes([...behaviourNotes, newNote]);
    setBehaviourForm({
      courseId: "",
      date: new Date().toISOString().split("T")[0],
      type: "neutral",
      description: "",
      action: "",
    });
    setIsAddingBehaviour(false);
  };

  const handleGoodToKnowSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newNote: GoodToKnowNote = {
      id: crypto.randomUUID(),
      studentId: student.id,
      date: goodToKnowForm.date,
      category: goodToKnowForm.category,
      title: goodToKnowForm.title,
      description: goodToKnowForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setGoodToKnowNotes([...goodToKnowNotes, newNote]);
    setGoodToKnowForm({
      date: new Date().toISOString().split("T")[0],
      category: "other",
      title: "",
      description: "",
    });
    setIsAddingGoodToKnow(false);
  };

  const handleGoodNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === goodNewsForm.courseId);
    if (!course) return;

    const newNote: GoodNewsNote = {
      id: crypto.randomUUID(),
      studentId: student.id,
      courseId: goodNewsForm.courseId,
      courseName: course.title || course.name || "",
      date: goodNewsForm.date,
      title: goodNewsForm.title,
      description: goodNewsForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setGoodNewsNotes([...goodNewsNotes, newNote]);
    setGoodNewsForm({
      courseId: "",
      date: new Date().toISOString().split("T")[0],
      title: "",
      description: "",
    });
    setIsAddingGoodNews(false);
  };

  const handleNeurodiversitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: student.id,
      date: neurodiversityForm.date,
      title: neurodiversityForm.title,
      description: neurodiversityForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNeurodiversityNotes([...(neurodiversityNotes || []), newNote]);
    setNeurodiversityForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsAddingNeurodiversity(false);
  };

  const handleHealthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: student.id,
      date: healthForm.date,
      title: healthForm.title,
      description: healthForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setHealthNotes([...(healthNotes || []), newNote]);
    setHealthForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsAddingHealth(false);
  };

  // new: general notes submit
  const handleGeneralNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: student.id,
      date: generalNoteForm.date,
      title: generalNoteForm.title,
      description: generalNoteForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setGeneralNotes([...(generalNotes || []), newNote]);
    setGeneralNoteForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsAddingNotes(false);
  };

  const deleteMark = (id: string) => setMarks(marks.filter((m) => m.id !== id));
  const deleteBehaviourNote = (id: string) => setBehaviourNotes(behaviourNotes.filter((n) => n.id !== id));
  const deleteGoodToKnowNote = (id: string) => setGoodToKnowNotes(goodToKnowNotes.filter((n) => n.id !== id));
  const deleteGoodNewsNote = (id: string) => setGoodNewsNotes(goodNewsNotes.filter((n) => n.id !== id));
  const deleteNeurodiversityNote = (id: string) => setNeurodiversityNotes((neurodiversityNotes || []).filter((n: any) => n.id !== id));
  const deleteHealthNote = (id: string) => setHealthNotes((healthNotes || []).filter((n: any) => n.id !== id));
  // new: delete general note
  const deleteGeneralNote = (id: string) => setGeneralNotes((generalNotes || []).filter((n: any) => n.id !== id));

  const studentMarks = marks.filter((m) => m.studentId === student.id);
  const studentBehaviourNotes = behaviourNotes.filter((n) => n.studentId === student.id);
  const studentGoodToKnowNotes = goodToKnowNotes.filter((n) => n.studentId === student.id);
  const studentGoodNewsNotes = goodNewsNotes.filter((n) => n.studentId === student.id);
  const studentNeurodiversityNotes = (neurodiversityNotes || []).filter((n: any) => n.studentId === student.id);
  const studentHealthNotes = (healthNotes || []).filter((n: any) => n.studentId === student.id);
  // new: filtered general notes
  const studentGeneralNotes = (generalNotes || []).filter((n: any) => n.studentId === student.id);

  const getBehaviourColor = (type: string) => {
    const colors = {
      positive: "bg-green-100 text-green-800 border-green-300",
      concern: "bg-red-100 text-red-800 border-red-300",
      neutral: "bg-gray-100 text-gray-800 border-gray-300",
    };
    return colors[type as keyof typeof colors];
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "learning-style": "bg-blue-100 text-blue-800",
      interest: "bg-purple-100 text-purple-800",
      family: "bg-pink-100 text-pink-800",
      health: "bg-orange-100 text-orange-800",
      other: "bg-gray-100 text-gray-800",
    };
    return colors[category as keyof typeof colors];
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => navigate("/students")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Students
        </Button>
        <h1 className="text-3xl font-bold text-[#1877f2]">
          {student.firstName} {student.lastName} - Reporting
        </h1>
        <p className="text-gray-600">Grade {student.grade}</p>
      </div>

      <Tabs defaultValue="coursemarks" className="w-full">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="coursemarks">Course Marks</TabsTrigger>
          <TabsTrigger value="marks">Notes</TabsTrigger>
          <TabsTrigger value="behaviour">Behaviour</TabsTrigger>
          <TabsTrigger value="goodtoknow">Good To Know</TabsTrigger>
          <TabsTrigger value="goodnews">Good News</TabsTrigger>
          <TabsTrigger value="neurodiversity">Neurodiversity</TabsTrigger>
          <TabsTrigger value="health">Health</TabsTrigger>
          <TabsTrigger value="notes">General Notes</TabsTrigger>
        </TabsList>

        {/* COURSE MARKS TAB */}
        <TabsContent value="coursemarks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#1877f2]">Overall Course Grades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentCourses.map((course) => {
                  const courseMarks = studentMarks.filter((m) => m.courseId === course.id);
                  
                  if (courseMarks.length === 0) {
                    return (
                      <div key={course.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold text-lg">{course.title || course.name}</h3>
                            <p className="text-sm text-gray-500">No assignments graded yet</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-gray-400">--</p>
                            <p className="text-sm text-gray-500">Course Grade</p>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  const average =
                    courseMarks.reduce((sum, m) => sum + m.percentage, 0) / courseMarks.length;
                  const roundedAverage = Math.round(average * 10) / 10;

                  return (
                    <div key={course.id} className="p-4 border rounded-lg bg-blue-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lg text-[#1877f2]">
                            {course.title || course.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Based on {courseMarks.length} assignment{courseMarks.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-4xl font-bold text-[#1877f2]">{roundedAverage}%</p>
                          <p className="text-sm text-gray-600">Course Grade</p>
                        </div>
                      </div>

                      <div className="mt-3 flex justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingCourseId(editingCourseId === course.id ? null : course.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete All Marks</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will remove all marks for {course.title || course.name}. Proceed?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => clearCourseMarks(course.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>

                      {editingCourseId === course.id && (
                        <div className="mt-4 space-y-2">
                          {courseMarks
                            .sort((a, b) => b.date.localeCompare(a.date))
                            .map((mark) => (
                              <div key={mark.id} className="p-3 border rounded-lg space-y-2 bg-white">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                  <Input value={mark.assignmentName} onChange={(e) => updateMarkRecalc(mark.id, { assignmentName: e.target.value })} />
                                  <Input value={mark.mark} onChange={(e) => updateMarkRecalc(mark.id, { mark: e.target.value })} />
                                  <Input value={mark.maxMark} onChange={(e) => updateMarkRecalc(mark.id, { maxMark: e.target.value })} />
                                  <Textarea rows={2} value={mark.notes || ''} onChange={(e) => updateMarkRecalc(mark.id, { notes: e.target.value })} />
                                </div>
                                <div className="flex justify-end">
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button variant="outline" size="sm">
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Delete Mark</AlertDialogTitle>
                                        <AlertDialogDescription>Are you sure you want to delete this mark?</AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => deleteMark(mark.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {studentCourses.length === 0 && (
                  <div className="py-8 text-center text-gray-500">
                    No courses assigned to this student.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MARKS TAB */}
        <TabsContent value="marks" className="space-y-4">
          {!isAddingMark && (
            <Button
              onClick={() => setIsAddingMark(true)}
              className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Mark
            </Button>
          )}

          {isAddingMark && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add New Mark</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleMarkSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="courseId">Course *</Label>
                      <Select
                        value={markForm.courseId}
                        onValueChange={(value) =>
                          setMarkForm({ ...markForm, courseId: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent>
                          {studentCourses.map((course) => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.title || course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="assignmentName">Assignment Name *</Label>
                      <Input
                        id="assignmentName"
                        value={markForm.assignmentName}
                        onChange={(e) =>
                          setMarkForm({ ...markForm, assignmentName: e.target.value })
                        }
                        placeholder="e.g., Quiz 1, Essay"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="mark">Mark *</Label>
                      <Input
                        id="mark"
                        type="number"
                        step="0.1"
                        value={markForm.mark}
                        onChange={(e) =>
                          setMarkForm({ ...markForm, mark: e.target.value })
                        }
                        placeholder="e.g., 85"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="maxMark">Out of *</Label>
                      <Input
                        id="maxMark"
                        type="number"
                        step="0.1"
                        value={markForm.maxMark}
                        onChange={(e) =>
                          setMarkForm({ ...markForm, maxMark: e.target.value })
                        }
                        placeholder="e.g., 100"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="date">Date *</Label>
                      <Input
                        id="date"
                        type="date"
                        value={markForm.date}
                        onChange={(e) =>
                          setMarkForm({ ...markForm, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      value={markForm.notes}
                      onChange={(e) =>
                        setMarkForm({ ...markForm, notes: e.target.value })
                      }
                      placeholder="Additional notes..."
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Mark
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddingMark(false)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {studentCourses.map((course) => {
            const courseMarks = studentMarks.filter((m) => m.courseId === course.id);
            if (courseMarks.length === 0) return null;

            const average =
              courseMarks.reduce((sum, m) => sum + m.percentage, 0) / courseMarks.length;

            return (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-[#1877f2]">{course.title || course.name}</CardTitle>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Course Average</p>
                      <p className="text-2xl font-bold text-[#1877f2]">
                        {Math.round(average * 10) / 10}%
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {courseMarks
                      .sort((a, b) => b.date.localeCompare(a.date))
                      .map((mark) => (
                        <div key={mark.id} className="p-3 border rounded-lg space-y-2">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <p className="font-medium">{mark.assignmentName}</p>
                              <p className="text-sm text-gray-600">{new Date(mark.date).toLocaleDateString()}</p>
                              {mark.notes && (
                                <p className="text-sm text-gray-500 mt-1 whitespace-pre-wrap">{mark.notes}</p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="text-lg font-bold">{mark.mark}/{mark.maxMark}</p>
                              <p className="text-sm text-gray-600">{mark.percentage}%</p>
                            </div>
                          </div>
                          {editingMarkId === mark.id && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                              <Input value={mark.assignmentName} onChange={(e) => updateMarkRecalc(mark.id, { assignmentName: e.target.value })} />
                              <Input value={mark.mark} onChange={(e) => updateMarkRecalc(mark.id, { mark: e.target.value })} />
                              <Input value={mark.maxMark} onChange={(e) => updateMarkRecalc(mark.id, { maxMark: e.target.value })} />
                              <Textarea rows={2} value={mark.notes || ''} onChange={(e) => updateMarkRecalc(mark.id, { notes: e.target.value })} />
                            </div>
                          )}
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" size="sm" onClick={() => setEditingMarkId(editingMarkId === mark.id ? null : mark.id)}>
                              <Pencil className="w-4 h-4 text-[#1877f2]" />
                            </Button>
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <Trash2 className="w-4 h-4 text-red-500" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Mark</AlertDialogTitle>
                                  <AlertDialogDescription>Are you sure you want to delete this mark?</AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => deleteMark(mark.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {studentMarks.length === 0 && !isAddingMark && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No marks recorded yet. Start by adding a mark!
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* BEHAVIOUR TAB */}
        <TabsContent value="behaviour" className="space-y-4">
          {!isAddingBehaviour && (
            <Button
              onClick={() => setIsAddingBehaviour(true)}
              className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Behaviour Note
            </Button>
          )}

          {isAddingBehaviour && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Behaviour Note</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleBehaviourSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="behaviourCourse">Course *</Label>
                      <Select
                        value={behaviourForm.courseId}
                        onValueChange={(value) =>
                          setBehaviourForm({ ...behaviourForm, courseId: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent>
                          {studentCourses.map((course) => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.title || course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="behaviourType">Type *</Label>
                      <Select
                        value={behaviourForm.type}
                        onValueChange={(value: any) =>
                          setBehaviourForm({ ...behaviourForm, type: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="positive">Positive</SelectItem>
                          <SelectItem value="concern">Concern</SelectItem>
                          <SelectItem value="neutral">Neutral</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="behaviourDate">Date *</Label>
                      <Input
                        id="behaviourDate"
                        type="date"
                        value={behaviourForm.date}
                        onChange={(e) =>
                          setBehaviourForm({ ...behaviourForm, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="behaviourDescription">Description *</Label>
                    <Textarea
                      id="behaviourDescription"
                      value={behaviourForm.description}
                      onChange={(e) =>
                        setBehaviourForm({
                          ...behaviourForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Describe the behaviour..."
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="behaviourAction">Action Taken</Label>
                    <Textarea
                      id="behaviourAction"
                      value={behaviourForm.action}
                      onChange={(e) =>
                        setBehaviourForm({ ...behaviourForm, action: e.target.value })
                      }
                      placeholder="What action was taken..."
                      rows={2}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Note
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddingBehaviour(false)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentBehaviourNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id} className={`border-l-4 ${getBehaviourColor(note.type)}`}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${getBehaviourColor(note.type)}`}
                          >
                            {note.type.charAt(0).toUpperCase() + note.type.slice(1)}
                          </span>
                          <span className="text-sm text-gray-600">{note.courseName}</span>
                          <span className="text-sm text-gray-500">
                            {new Date(note.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-gray-800 mb-2">{note.description}</p>
                        {note.action && (
                          <p className="text-sm text-gray-600">
                            <strong>Action:</strong> {note.action}
                          </p>
                        )}
                      </div>
                      {editingBehaviourId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Textarea rows={3} value={note.description} onChange={(e) => updateBehaviour(note.id, { description: e.target.value })} />
                          <Textarea rows={2} value={note.action || ''} onChange={(e) => updateBehaviour(note.id, { action: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingBehaviourId(editingBehaviourId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Note</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this behaviour note?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteBehaviourNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentBehaviourNotes.length === 0 && !isAddingBehaviour && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No behaviour notes yet. Start by adding a note!
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* GOOD TO KNOW TAB */}
        <TabsContent value="goodtoknow" className="space-y-4">
          {!isAddingGoodToKnow && (
            <Button
              onClick={() => setIsAddingGoodToKnow(true)}
              className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Good To Know Note
            </Button>
          )}

          {isAddingGoodToKnow && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Good To Know Note</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGoodToKnowSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gtkCategory">Category *</Label>
                      <Select
                        value={goodToKnowForm.category}
                        onValueChange={(value: any) =>
                          setGoodToKnowForm({ ...goodToKnowForm, category: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="learning-style">Learning Style</SelectItem>
                          <SelectItem value="interest">Interest</SelectItem>
                          <SelectItem value="family">Family</SelectItem>
                          <SelectItem value="health">Health</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="gtkDate">Date *</Label>
                      <Input
                        id="gtkDate"
                        type="date"
                        value={goodToKnowForm.date}
                        onChange={(e) =>
                          setGoodToKnowForm({ ...goodToKnowForm, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="gtkTitle">Title *</Label>
                    <Input
                      id="gtkTitle"
                      value={goodToKnowForm.title}
                      onChange={(e) =>
                        setGoodToKnowForm({ ...goodToKnowForm, title: e.target.value })
                      }
                      placeholder="e.g., Prefers visual learning"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="gtkDescription">Description *</Label>
                    <Textarea
                      id="gtkDescription"
                      value={goodToKnowForm.description}
                      onChange={(e) =>
                        setGoodToKnowForm({
                          ...goodToKnowForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Additional details..."
                      rows={3}
                      required
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Note
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddingGoodToKnow(false)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentGoodToKnowNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id}>
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(note.category)}`}
                          >
                            {note.category
                              .split("-")
                              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                              .join(" ")}
                          </span>
                          <span className="text-sm text-gray-500">
                            {new Date(note.date).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">{note.title}</h3>
                        <p className="text-gray-600">{note.description}</p>
                      </div>
                      {editingGoodToKnowId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Input value={note.title} onChange={(e) => updateGoodToKnow(note.id, { title: e.target.value })} />
                          <Textarea rows={3} value={note.description} onChange={(e) => updateGoodToKnow(note.id, { description: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingGoodToKnowId(editingGoodToKnowId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Note</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this note?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteGoodToKnowNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentGoodToKnowNotes.length === 0 && !isAddingGoodToKnow && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No notes yet. Start by adding important information about this student!
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* GOOD NEWS TAB */}
        <TabsContent value="goodnews" className="space-y-4">
          {!isAddingGoodNews && (
            <Button
              onClick={() => setIsAddingGoodNews(true)}
              className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Good News
            </Button>
          )}

          {isAddingGoodNews && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Good News</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGoodNewsSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="gnCourse">Course *</Label>
                      <Select
                        value={goodNewsForm.courseId}
                        onValueChange={(value) =>
                          setGoodNewsForm({ ...goodNewsForm, courseId: value })
                        }
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select course" />
                        </SelectTrigger>
                        <SelectContent>
                          {studentCourses.map((course) => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.title || course.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="gnDate">Date *</Label>
                      <Input
                        id="gnDate"
                        type="date"
                        value={goodNewsForm.date}
                        onChange={(e) =>
                          setGoodNewsForm({ ...goodNewsForm, date: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="gnTitle">Title *</Label>
                    <Input
                      id="gnTitle"
                      value={goodNewsForm.title}
                      onChange={(e) =>
                        setGoodNewsForm({ ...goodNewsForm, title: e.target.value })
                      }
                      placeholder="e.g., Excellent presentation!"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="gnDescription">Description *</Label>
                    <Textarea
                      id="gnDescription"
                      value={goodNewsForm.description}
                      onChange={(e) =>
                        setGoodNewsForm({
                          ...goodNewsForm,
                          description: e.target.value,
                        })
                      }
                      placeholder="Share the good news..."
                      rows={3}
                      required
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Good News
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddingGoodNews(false)}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentGoodNewsNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id} className="border-l-4 border-l-green-500 bg-green-50">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-medium text-green-700">
                            {note.courseName}
                          </span>
                          <span className="text-sm text-gray-500">
                            {new Date(note.date).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">🎉 {note.title}</h3>
                        <p className="text-gray-700">{note.description}</p>
                      </div>
                      {editingGoodNewsId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Input value={note.title} onChange={(e) => updateGoodNews(note.id, { title: e.target.value })} />
                          <Textarea rows={3} value={note.description} onChange={(e) => updateGoodNews(note.id, { description: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingGoodNewsId(editingGoodNewsId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Good News</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this good news?
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteGoodNewsNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentGoodNewsNotes.length === 0 && !isAddingGoodNews && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No good news yet. Start celebrating student achievements!
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* NEURODIVERSITY TAB */}
        <TabsContent value="neurodiversity" className="space-y-4">
          {!isAddingNeurodiversity && (
            <Button onClick={() => setIsAddingNeurodiversity(true)} className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
              <Plus className="w-4 h-4 mr-2" />
              Add Neurodiversity Note
            </Button>
          )}

          {isAddingNeurodiversity && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Neurodiversity Note</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleNeurodiversitySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="neuroDate">Date *</Label>
                      <Input id="neuroDate" type="date" value={neurodiversityForm.date} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, date: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="neuroTitle">Title *</Label>
                      <Input id="neuroTitle" value={neurodiversityForm.title} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, title: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="neuroDesc">Description *</Label>
                    <Textarea id="neuroDesc" value={neurodiversityForm.description} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, description: e.target.value })} rows={3} required />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
                      <Save className="w-4 h-4 mr-2" />
                      Save Note
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsAddingNeurodiversity(false)}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentNeurodiversityNotes
              .sort((a: any, b: any) => b.date.localeCompare(a.date))
              .map((note: any) => (
                <Card key={note.id} className="border-l-4 border-l-violet-500 bg-violet-50">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">{note.title}</h3>
                        <p className="text-gray-700">{note.description}</p>
                      </div>
                      {editingNeuroId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Input value={note.title} onChange={(e) => updateNeurodiversity(note.id, { title: e.target.value })} />
                          <Textarea rows={3} value={note.description} onChange={(e) => updateNeurodiversity(note.id, { description: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingNeuroId(editingNeuroId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm"><Trash2 className="w-4 h-4 text-red-500" /></Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Note</AlertDialogTitle>
                              <AlertDialogDescription>Are you sure you want to delete this note?</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteNeurodiversityNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentNeurodiversityNotes.length === 0 && !isAddingNeurodiversity && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">No neurodiversity notes yet. Start by adding a note!</CardContent>
            </Card>
          )}
        </TabsContent>

        {/* HEALTH TAB */}
        <TabsContent value="health" className="space-y-4">
          {!isAddingHealth && (
            <Button onClick={() => setIsAddingHealth(true)} className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
              <Plus className="w-4 h-4 mr-2" />
              Add Health Note
            </Button>
          )}

          {isAddingHealth && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Health Note</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleHealthSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="healthDate">Date *</Label>
                      <Input id="healthDate" type="date" value={healthForm.date} onChange={(e) => setHealthForm({ ...healthForm, date: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="healthTitle">Title *</Label>
                      <Input id="healthTitle" value={healthForm.title} onChange={(e) => setHealthForm({ ...healthForm, title: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="healthDesc">Description *</Label>
                    <Textarea id="healthDesc" value={healthForm.description} onChange={(e) => setHealthForm({ ...healthForm, description: e.target.value })} rows={3} required />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
                      <Save className="w-4 h-4 mr-2" />
                      Save Note
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsAddingHealth(false)}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentHealthNotes
              .sort((a: any, b: any) => b.date.localeCompare(a.date))
              .map((note: any) => (
                <Card key={note.id} className="border-l-4 border-l-rose-500 bg-rose-50">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">{note.title}</h3>
                        <p className="text-gray-700">{note.description}</p>
                      </div>
                      {editingHealthId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Input value={note.title} onChange={(e) => updateHealth(note.id, { title: e.target.value })} />
                          <Textarea rows={3} value={note.description} onChange={(e) => updateHealth(note.id, { description: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingHealthId(editingHealthId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm"><Trash2 className="w-4 h-4 text-red-500" /></Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Note</AlertDialogTitle>
                              <AlertDialogDescription>Are you sure you want to delete this note?</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteHealthNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentHealthNotes.length === 0 && !isAddingHealth && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">No health notes yet. Start by adding a note!</CardContent>
            </Card>
          )}
        </TabsContent>

        {/* NOTES TAB */}
        <TabsContent value="notes" className="space-y-4">
          {!isAddingNotes && (
            <Button onClick={() => setIsAddingNotes(true)} className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
              <Plus className="w-4 h-4 mr-2" />
              Add Note
            </Button>
          )}

          {isAddingNotes && (
            <Card className="border-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2]">Add Note</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGeneralNoteSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="genDate">Date *</Label>
                      <Input id="genDate" type="date" value={generalNoteForm.date} onChange={(e) => setGeneralNoteForm({ ...generalNoteForm, date: e.target.value })} required />
                    </div>
                    <div>
                      <Label htmlFor="genTitle">Title *</Label>
                      <Input id="genTitle" value={generalNoteForm.title} onChange={(e) => setGeneralNoteForm({ ...generalNoteForm, title: e.target.value })} required />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="genDesc">Description *</Label>
                    <Textarea id="genDesc" value={generalNoteForm.description} onChange={(e) => setGeneralNoteForm({ ...generalNoteForm, description: e.target.value })} rows={3} required />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black">
                      <Save className="w-4 h-4 mr-2" />
                      Save Note
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setIsAddingNotes(false)}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            {studentGeneralNotes
              .sort((a: any, b: any) => b.date.localeCompare(a.date))
              .map((note: any) => (
                <Card key={note.id} className="border-l-4 border-l-sky-500 bg-sky-50">
                  <CardContent className="pt-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-1">{note.title}</h3>
                        <p className="text-gray-700">{note.description}</p>
                      </div>
                      {editingGeneralId === note.id && (
                        <div className="space-y-2 mt-3">
                          <Input value={note.title} onChange={(e) => updateGeneral(note.id, { title: e.target.value })} />
                          <Textarea rows={3} value={note.description} onChange={(e) => updateGeneral(note.id, { description: e.target.value })} />
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" onClick={() => setEditingGeneralId(editingGeneralId === note.id ? null : note.id)}>
                          <Pencil className="w-4 h-4 text-[#1877f2]" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm"><Trash2 className="w-4 h-4 text-red-500" /></Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Note</AlertDialogTitle>
                              <AlertDialogDescription>Are you sure you want to delete this note?</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => deleteGeneralNote(note.id)} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentGeneralNotes.length === 0 && !isAddingNotes && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">No notes yet. Start by adding a note!</CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentReporting;