import React, { useState, useEffect } from "react";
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
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { StudentMark, BehaviourNote, GoodToKnowNote, GoodNewsNote } from "@/types";
import { useStudents } from "@/hooks/useLocalStorage";
import {
  ArrowLeft,
  PlusCircle,
  Edit,
  Trash2,
  TrendingUp,
  FileText,
  AlertCircle,
  Info,
  Sparkles,
  Pencil,
} from "lucide-react";

const StudentReports = () => {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [students] = useStudents();

  const student = Array.isArray(students) ? students.find((s: any) => s.id === studentId) : undefined;

  const [marks, setMarks] = useLocalStorage<StudentMark[]>("studentMarks", []);
  const [behaviourNotes, setBehaviourNotes] = useLocalStorage<BehaviourNote[]>("behaviourNotes", []);
  const [goodToKnowNotes, setGoodToKnowNotes] = useLocalStorage<GoodToKnowNote[]>("goodToKnowNotes", []);
  const [goodNewsNotes, setGoodNewsNotes] = useLocalStorage<GoodNewsNote[]>("goodNewsNotes", []);
  const [neurodiversityNotes, setNeurodiversityNotes] = useLocalStorage<any[]>("neurodiversityNotes", []);
  const [healthNotes, setHealthNotes] = useLocalStorage<any[]>("healthNotes", []);
  // general notes store
  const [generalNotes, setGeneralNotes] = useLocalStorage<any[]>("studentNotes", []);

  // guard: ensure hooks exist before using
  if (!Array.isArray(students)) {
    return (
      <div className="max-w-7xl mx-auto bg-white p-6">
        <p>Students data unavailable. Please reload.</p>
      </div>
    );
  }

  // unify EN/FR storage keys (migrate legacy fr keys -> unified)
  useEffect(() => {
    try {
      const mergeKeys = (
        primaryKey: string,
        altKeys: string[],
        current: any[],
        setter: (val: any[]) => void
      ) => {
        let merged = Array.isArray(current) ? [...current] : [];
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
      // general notes
      mergeKeys("studentNotes", ["studentNotes-fr", "fr.studentNotes"], generalNotes, setGeneralNotes);
    } catch {}
  }, []);

  // inline edit state ids
  const [editingMarkId, setEditingMarkId] = useState<string | null>(null);
  const [editingBehaviourId, setEditingBehaviourId] = useState<string | null>(null);
  const [editingGoodToKnowId, setEditingGoodToKnowId] = useState<string | null>(null);
  const [editingGoodNewsId, setEditingGoodNewsId] = useState<string | null>(null);
  const [editingNeuroId, setEditingNeuroId] = useState<string | null>(null);
  const [editingHealthId, setEditingHealthId] = useState<string | null>(null);
  const [editingGeneralId, setEditingGeneralId] = useState<string | null>(null);

  // helpers to update items inline
  const updateItem = (list: any[], setter: (val: any[]) => void, id: string, patch: any) => {
    const next = (list || []).map((n: any) =>
      n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
    );
    setter(next);
  };
  const updateMarkRecalc = (id: string, patch: Partial<StudentMark>) => {
    const next = (marks || []).map((m: any) => {
      if (m.id === id) {
        const updated: any = { ...m, ...patch };
        const markNum = parseFloat(updated.mark);
        const maxNum = parseFloat(updated.maxMark);
        if (!isNaN(markNum) && !isNaN(maxNum) && maxNum > 0) {
          updated.percentage = Math.round((markNum / maxNum) * 100 * 10) / 10;
        }
        return { ...updated, updatedAt: new Date().toISOString() };
      }
      return m;
    });
    setMarks(next);
  };
  const updateBehaviour = (id: string, patch: Partial<BehaviourNote>) => updateItem(behaviourNotes, setBehaviourNotes, id, patch);
  const updateGoodToKnow = (id: string, patch: Partial<GoodToKnowNote>) => updateItem(goodToKnowNotes, setGoodToKnowNotes, id, patch);
  const updateGoodNews = (id: string, patch: Partial<GoodNewsNote>) => updateItem(goodNewsNotes, setGoodNewsNotes, id, patch);
  const updateNeurodiversity = (id: string, patch: any) => updateItem(neurodiversityNotes, setNeurodiversityNotes, id, patch);
  const updateHealth = (id: string, patch: any) => updateItem(healthNotes, setHealthNotes, id, patch);
  const updateGeneral = (id: string, patch: any) => updateItem(generalNotes, setGeneralNotes, id, patch);

  const [isMarkDialogOpen, setIsMarkDialogOpen] = useState(false);
  const [isBehaviourDialogOpen, setIsBehaviourDialogOpen] = useState(false);
  const [isGoodToKnowDialogOpen, setIsGoodToKnowDialogOpen] = useState(false);
  const [isGoodNewsDialogOpen, setIsGoodNewsDialogOpen] = useState(false);
  const [isNeurodiversityDialogOpen, setIsNeurodiversityDialogOpen] = useState(false);
  const [isHealthDialogOpen, setIsHealthDialogOpen] = useState(false);
  const [isGeneralDialogOpen, setIsGeneralDialogOpen] = useState(false);

  const [markForm, setMarkForm] = useState({
    assignmentName: "",
    mark: "",
    maxMark: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const [behaviourForm, setBehaviourForm] = useState({
    date: new Date().toISOString().split("T")[0],
    type: "neutral" as "positive" | "concern" | "neutral",
    description: "",
    action: "",
  });

  const [goodToKnowForm, setGoodToKnowForm] = useState({
    date: new Date().toISOString().split("T")[0],
    category: "",
    title: "",
    description: "",
  });

  const [goodNewsForm, setGoodNewsForm] = useState({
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
  const [generalNoteForm, setGeneralNoteForm] = useState({
    date: new Date().toISOString().split("T")[0],
    title: "",
    description: "",
  });

  // derive per-student views from unified storage
  const studentMarks = marks.filter((m) => m.studentId === (student as any)?.id);
  const studentBehaviourNotes = behaviourNotes.filter((n) => n.studentId === (student as any)?.id);
  const studentGoodToKnowNotes = goodToKnowNotes.filter((n) => n.studentId === (student as any)?.id);
  const studentGoodNewsNotes = goodNewsNotes.filter((n) => n.studentId === (student as any)?.id);
  const studentNeurodiversityNotes = neurodiversityNotes.filter((n: any) => n.studentId === (student as any)?.id);
  const studentHealthNotes = healthNotes.filter((n: any) => n.studentId === (student as any)?.id);
  const studentGeneralNotes = generalNotes.filter((n: any) => n.studentId === (student as any)?.id);

  if (!student) {
    return (
      <div className="max-w-7xl mx-auto bg-white p-6">
        <p>Student not found</p>
      </div>
    );
  }

  const calculateCourseAverage = () => {
    if (studentMarks.length === 0) return 0;
    const total = studentMarks.reduce((sum, mark) => sum + (mark.percentage || 0), 0);
    return (total / studentMarks.length).toFixed(1);
  };

  const handleAddMark = (e: React.FormEvent) => {
    e.preventDefault();
    const percentage = (parseFloat(markForm.mark) / parseFloat(markForm.maxMark)) * 100;
    const newMark: StudentMark = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      courseId: (student as any).courseId || "",
      courseName: (student as any).courseName || "",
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
      assignmentName: "",
      mark: "",
      maxMark: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setIsMarkDialogOpen(false);
  };

  const handleDeleteMark = (id: string) => {
    if (confirm("Delete this mark?")) {
      setMarks(marks.filter((m) => m.id !== id));
    }
  };

  const handleAddBehaviour = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: BehaviourNote = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      courseId: (student as any).courseId || "",
      courseName: (student as any).courseName || "",
      date: behaviourForm.date,
      type: behaviourForm.type,
      description: behaviourForm.description,
      action: behaviourForm.action,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBehaviourNotes([...behaviourNotes, newNote]);
    setBehaviourForm({
      date: new Date().toISOString().split("T")[0],
      type: "neutral",
      description: "",
      action: "",
    });
    setIsBehaviourDialogOpen(false);
  };

  const handleDeleteBehaviour = (id: string) => {
    if (confirm("Delete this note?")) {
      setBehaviourNotes(behaviourNotes.filter((n) => n.id !== id));
    }
  };

  const handleAddGoodToKnow = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: GoodToKnowNote = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      date: goodToKnowForm.date,
      category: goodToKnowForm.category || "",
      title: goodToKnowForm.title,
      description: goodToKnowForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setGoodToKnowNotes([...goodToKnowNotes, newNote]);
    setGoodToKnowForm({
      date: new Date().toISOString().split("T")[0],
      category: "",
      title: "",
      description: "",
    });
    setIsGoodToKnowDialogOpen(false);
  };

  const handleDeleteGoodToKnow = (id: string) => {
    if (confirm("Delete this note?")) {
      setGoodToKnowNotes(goodToKnowNotes.filter((n) => n.id !== id));
    }
  };

  const handleAddGoodNews = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: GoodNewsNote = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      courseId: (student as any).courseId || "",
      courseName: (student as any).courseName || "",
      date: goodNewsForm.date,
      title: goodNewsForm.title,
      description: goodNewsForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setGoodNewsNotes([...goodNewsNotes, newNote]);
    setGoodNewsForm({
      date: new Date().toISOString().split("T")[0],
      title: "",
      description: "",
    });
    setIsGoodNewsDialogOpen(false);
  };

  const handleDeleteGoodNews = (id: string) => {
    if (confirm("Delete this note?")) {
      setGoodNewsNotes(goodNewsNotes.filter((n) => n.id !== id));
    }
  };

  const handleAddNeurodiversity = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      date: neurodiversityForm.date,
      title: neurodiversityForm.title,
      description: neurodiversityForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setNeurodiversityNotes([...neurodiversityNotes, newNote]);
    setNeurodiversityForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsNeurodiversityDialogOpen(false);
  };

  const handleDeleteNeurodiversity = (id: string) => {
    if (confirm("Delete this note?")) {
      setNeurodiversityNotes(neurodiversityNotes.filter((n: any) => n.id !== id));
    }
  };

  const handleAddHealth = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      date: healthForm.date,
      title: healthForm.title,
      description: healthForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setHealthNotes([...healthNotes, newNote]);
    setHealthForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsHealthDialogOpen(false);
  };

  const handleDeleteHealth = (id: string) => {
    if (confirm("Delete this note?")) {
      setHealthNotes(healthNotes.filter((n: any) => n.id !== id));
    }
  };

  const handleAddGeneralNote = (e: React.FormEvent) => {
    e.preventDefault();
    const newNote: any = {
      id: crypto.randomUUID(),
      studentId: (student as any).id,
      date: generalNoteForm.date,
      title: generalNoteForm.title,
      description: generalNoteForm.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setGeneralNotes([...(generalNotes || []), newNote]);
    setGeneralNoteForm({ date: new Date().toISOString().split("T")[0], title: "", description: "" });
    setIsGeneralDialogOpen(false);
  };

  const deleteGeneralNote = (id: string) => {
    setGeneralNotes((generalNotes || []).filter((n: any) => n.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto bg-white p-6">
      <div className="flex items-center mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate("/students")}
          className="mr-4"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-[#1877f2]">
            {student.firstName} {student.lastName} - Reports
          </h1>
          <p className="text-gray-500">
            {student.grade} • {student.courseName}
          </p>
        </div>
      </div>

      <Tabs defaultValue="course-marks" className="w-full">
        <TabsList className="grid w-full grid-cols-8">
          <TabsTrigger value="course-marks">Course Marks</TabsTrigger>
          <TabsTrigger value="marks">Notes</TabsTrigger>
          <TabsTrigger value="behaviour">Behaviour</TabsTrigger>
          <TabsTrigger value="good-to-know">Good to Know</TabsTrigger>
          <TabsTrigger value="good-news">Good News</TabsTrigger>
          <TabsTrigger value="neurodiversity">Neurodiversity</TabsTrigger>
          <TabsTrigger value="health">Health</TabsTrigger>
          <TabsTrigger value="notes">General Notes</TabsTrigger>
        </TabsList>

        {/* Course Marks Tab */}
        <TabsContent value="course-marks">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-[#1877f2]">
                <TrendingUp className="mr-2 h-5 w-5" />
                Course Average
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-6xl font-bold text-[#1877f2] mb-2">
                  {calculateCourseAverage()}%
                </div>
                <p className="text-gray-500">
                  Based on {studentMarks.length} assignment{studentMarks.length !== 1 ? "s" : ""}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Marks Tab */}
        <TabsContent value="marks">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Notes</CardTitle>
                <Button
                  onClick={() => setIsMarkDialogOpen(true)}
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentMarks.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  No marks recorded yet
                </p>
              ) : (
                <div className="space-y-3">
                  {studentMarks.map((mark) => (
                    <div
                      key={mark.id}
                      className="border rounded-lg p-4"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#1877f2]">{mark.assignmentName}</h3>
                          <p className="text-sm text-gray-500">{new Date(mark.date).toLocaleDateString()}</p>
                          <p className="mt-2">
                            <span className="font-bold text-lg">{mark.mark}/{mark.maxMark}</span>
                            <span className="ml-2 text-gray-600">({mark.percentage.toFixed(1)}%)</span>
                          </p>
                          {mark.notes && (
                            <p className="text-sm text-gray-600 mt-2">{mark.notes}</p>
                          )}
                          {editingMarkId === mark.id && (
                            <>
                              <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2">
                                <Input value={mark.assignmentName} onChange={(e) => updateMarkRecalc(mark.id, { assignmentName: e.target.value })} />
                                <Input value={mark.mark} onChange={(e) => updateMarkRecalc(mark.id, { mark: e.target.value })} />
                                <Input value={mark.maxMark} onChange={(e) => updateMarkRecalc(mark.id, { maxMark: e.target.value })} />
                                <Textarea rows={2} value={mark.notes || ''} onChange={(e) => updateMarkRecalc(mark.id, { notes: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingMarkId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingMarkId(editingMarkId === mark.id ? null : mark.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteMark(mark.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Behaviour Tab */}
        <TabsContent value="behaviour">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Behaviour Notes</CardTitle>
                <Button
                  onClick={() => setIsBehaviourDialogOpen(true)}
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentBehaviourNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No behaviour notes yet</p>
              ) : (
                <div className="space-y-3">
                  {studentBehaviourNotes.map((note) => (
                    <div key={note.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">{note.type}</span>
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <p className="text-gray-700">{note.description}</p>
                          {note.action && (
                            <p className="text-sm text-gray-600 mt-2"><strong>Action:</strong> {note.action}</p>
                          )}
                          {editingBehaviourId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Textarea rows={3} value={note.description} onChange={(e) => updateBehaviour(note.id, { description: e.target.value })} />
                                <Textarea rows={2} value={note.action || ''} onChange={(e) => updateBehaviour(note.id, { action: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingBehaviourId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingBehaviourId(editingBehaviourId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteBehaviour(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Good to Know Tab */}
        <TabsContent value="good-to-know">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Good to Know</CardTitle>
                <Button onClick={() => setIsGoodToKnowDialogOpen(true)} className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentGoodToKnowNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No notes yet</p>
              ) : (
                <div className="space-y-3">
                  {studentGoodToKnowNotes.map((note) => (
                    <div key={note.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 rounded text-xs font-semibold bg-blue-100 text-blue-800">{note.category}</span>
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-semibold text-[#1877f2] mb-1">{note.title}</h3>
                          <p className="text-gray-700">{note.description}</p>
                          {editingGoodToKnowId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Input value={note.title} onChange={(e) => updateGoodToKnow(note.id, { title: e.target.value })} />
                                <Textarea rows={3} value={note.description} onChange={(e) => updateGoodToKnow(note.id, { description: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingGoodToKnowId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingGoodToKnowId(editingGoodToKnowId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteGoodToKnow(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Good News Tab */}
        <TabsContent value="good-news">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Good News</CardTitle>
                <Button onClick={() => setIsGoodNewsDialogOpen(true)} className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Good News
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentGoodNewsNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No good news yet</p>
              ) : (
                <div className="space-y-3">
                  {studentGoodNewsNotes.map((note) => (
                    <div key={note.id} className="border rounded-lg p-4 bg-green-50">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="h-4 w-4 text-green-600" />
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-semibold text-[#1877f2] mb-1">{note.title}</h3>
                          <p className="text-gray-700">{note.description}</p>
                          {editingGoodNewsId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Input value={note.title} onChange={(e) => updateGoodNews(note.id, { title: e.target.value })} />
                                <Textarea rows={3} value={note.description} onChange={(e) => updateGoodNews(note.id, { description: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingGoodNewsId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingGoodNewsId(editingGoodNewsId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteGoodNews(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Neurodiversity Tab */}
        <TabsContent value="neurodiversity">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Neurodiversity</CardTitle>
                <Button onClick={() => setIsNeurodiversityDialogOpen(true)} className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentNeurodiversityNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No notes yet</p>
              ) : (
                <div className="space-y-3">
                  {studentNeurodiversityNotes.map((note: any) => (
                    <div key={note.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-semibold text-[#1877f2] mb-1">{note.title}</h3>
                          <p className="text-gray-700">{note.description}</p>
                          {editingNeuroId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Input value={note.title} onChange={(e) => updateNeurodiversity(note.id, { title: e.target.value })} />
                                <Textarea rows={3} value={note.description} onChange={(e) => updateNeurodiversity(note.id, { description: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingNeuroId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingNeuroId(editingNeuroId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteNeurodiversity(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Health Tab */}
        <TabsContent value="health">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">Health</CardTitle>
                <Button onClick={() => setIsHealthDialogOpen(true)} className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentHealthNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No notes yet</p>
              ) : (
                <div className="space-y-3">
                  {studentHealthNotes.map((note: any) => (
                    <div key={note.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-semibold text-[#1877f2] mb-1">{note.title}</h3>
                          <p className="text-gray-700">{note.description}</p>
                          {editingHealthId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Input value={note.title} onChange={(e) => updateHealth(note.id, { title: e.target.value })} />
                                <Textarea rows={3} value={note.description} onChange={(e) => updateHealth(note.id, { description: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingHealthId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingHealthId(editingHealthId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteHealth(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* General Notes Tab */}
        <TabsContent value="notes">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="text-[#1877f2]">General Notes</CardTitle>
                <Button
                  onClick={() => setIsGeneralDialogOpen(true)}
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Note
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {studentGeneralNotes.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No notes yet</p>
              ) : (
                <div className="space-y-3">
                  {studentGeneralNotes.map((note: any) => (
                    <div key={note.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-sm text-gray-500">{new Date(note.date).toLocaleDateString()}</span>
                          </div>
                          <h3 className="font-semibold text-[#1877f2] mb-1">{note.title}</h3>
                          <p className="text-gray-700">{note.description}</p>
                          {editingGeneralId === note.id && (
                            <>
                              <div className="mt-3 space-y-2">
                                <Input value={note.title} onChange={(e) => updateGeneral(note.id, { title: e.target.value })} />
                                <Textarea rows={3} value={note.description} onChange={(e) => updateGeneral(note.id, { description: e.target.value })} />
                              </div>
                              <div className="mt-3 flex justify-end">
                                <Button size="sm" className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setEditingGeneralId(null)}>
                                  Save
                                </Button>
                              </div>
                            </>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" onClick={() => setEditingGeneralId(editingGeneralId === note.id ? null : note.id)}>
                            <Pencil className="h-4 w-4 text-[#1877f2]" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteGeneralNote(note.id)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Mark Dialog */}
      <Dialog open={isMarkDialogOpen} onOpenChange={setIsMarkDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Mark</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddMark} className="space-y-4">
            <div>
              <Label htmlFor="assignmentName">Assignment Name *</Label>
              <Input
                id="assignmentName"
                value={markForm.assignmentName}
                onChange={(e) =>
                  setMarkForm({ ...markForm, assignmentName: e.target.value })
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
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
                  required
                />
              </div>
              <div>
                <Label htmlFor="maxMark">Max Mark *</Label>
                <Input
                  id="maxMark"
                  type="number"
                  step="0.1"
                  value={markForm.maxMark}
                  onChange={(e) =>
                    setMarkForm({ ...markForm, maxMark: e.target.value })
                  }
                  required
                />
              </div>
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
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                value={markForm.notes}
                onChange={(e) =>
                  setMarkForm({ ...markForm, notes: e.target.value })
                }
                rows={3}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsMarkDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              >
                Add Mark
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Behaviour Dialog */}
      <Dialog
        open={isBehaviourDialogOpen}
        onOpenChange={setIsBehaviourDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Behaviour Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddBehaviour} className="space-y-4">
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
            <div>
              <Label htmlFor="type">Type *</Label>
              <Select
                value={behaviourForm.type}
                onValueChange={(value: any) =>
                  setBehaviourForm({ ...behaviourForm, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="positive">Positive</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="concern">Concern</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={behaviourForm.description}
                onChange={(e) =>
                  setBehaviourForm({
                    ...behaviourForm,
                    description: e.target.value,
                  })
                }
                rows={3}
                required
              />
            </div>
            <div>
              <Label htmlFor="action">Action Taken</Label>
              <Textarea
                id="action"
                value={behaviourForm.action}
                onChange={(e) =>
                  setBehaviourForm({ ...behaviourForm, action: e.target.value })
                }
                rows={2}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsBehaviourDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              >
                Add Note
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Good to Know Dialog */}
      <Dialog
        open={isGoodToKnowDialogOpen}
        onOpenChange={setIsGoodToKnowDialogOpen}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Good to Know Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddGoodToKnow} className="space-y-4">
            <div>
              <Label htmlFor="goodToKnowDate">Date *</Label>
              <Input
                id="goodToKnowDate"
                type="date"
                value={goodToKnowForm.date}
                onChange={(e) =>
                  setGoodToKnowForm({ ...goodToKnowForm, date: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Category *</Label>
              <Input
                id="category"
                value={goodToKnowForm.category}
                onChange={(e) =>
                  setGoodToKnowForm({
                    ...goodToKnowForm,
                    category: e.target.value,
                  })
                }
                placeholder="e.g., Learning Style, Interest, Family"
                required
              />
            </div>
            <div>
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={goodToKnowForm.title}
                onChange={(e) =>
                  setGoodToKnowForm({ ...goodToKnowForm, title: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="goodToKnowDescription">Description *</Label>
              <Textarea
                id="goodToKnowDescription"
                value={goodToKnowForm.description}
                onChange={(e) =>
                  setGoodToKnowForm({
                    ...goodToKnowForm,
                    description: e.target.value,
                  })
                }
                rows={3}
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsGoodToKnowDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              >
                Add Note
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Good News Dialog */}
      <Dialog open={isGoodNewsDialogOpen} onOpenChange={setIsGoodNewsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Good News</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddGoodNews} className="space-y-4">
            <div>
              <Label htmlFor="goodNewsDate">Date *</Label>
              <Input
                id="goodNewsDate"
                type="date"
                value={goodNewsForm.date}
                onChange={(e) =>
                  setGoodNewsForm({ ...goodNewsForm, date: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="goodNewsTitle">Title *</Label>
              <Input
                id="goodNewsTitle"
                value={goodNewsForm.title}
                onChange={(e) =>
                  setGoodNewsForm({ ...goodNewsForm, title: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="goodNewsDescription">Description *</Label>
              <Textarea
                id="goodNewsDescription"
                value={goodNewsForm.description}
                onChange={(e) =>
                  setGoodNewsForm({
                    ...goodNewsForm,
                    description: e.target.value,
                  })
                }
                rows={3}
                required
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsGoodNewsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              >
                Add Good News
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Neurodiversity Dialog */}
      <Dialog open={isNeurodiversityDialogOpen} onOpenChange={setIsNeurodiversityDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Neurodiversity Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddNeurodiversity} className="space-y-4">
            <div>
              <Label htmlFor="neuroDate">Date *</Label>
              <Input id="neuroDate" type="date" value={neurodiversityForm.date} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, date: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="neuroTitle">Title *</Label>
              <Input id="neuroTitle" value={neurodiversityForm.title} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, title: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="neuroDesc">Description *</Label>
              <Textarea id="neuroDesc" value={neurodiversityForm.description} onChange={(e) => setNeurodiversityForm({ ...neurodiversityForm, description: e.target.value })} rows={3} required />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsNeurodiversityDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white">Add Note</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Health Dialog */}
      <Dialog open={isHealthDialogOpen} onOpenChange={setIsHealthDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add Health Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddHealth} className="space-y-4">
            <div>
              <Label htmlFor="healthDate">Date *</Label>
              <Input id="healthDate" type="date" value={healthForm.date} onChange={(e) => setHealthForm({ ...healthForm, date: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="healthTitle">Title *</Label>
              <Input id="healthTitle" value={healthForm.title} onChange={(e) => setHealthForm({ ...healthForm, title: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="healthDesc">Description *</Label>
              <Textarea id="healthDesc" value={healthForm.description} onChange={(e) => setHealthForm({ ...healthForm, description: e.target.value })} rows={3} required />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsHealthDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white">Add Note</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add General Note Dialog */}
      <Dialog open={isGeneralDialogOpen} onOpenChange={setIsGeneralDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">Add General Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddGeneralNote} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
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
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsGeneralDialogOpen(false)}>Cancel</Button>
              <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white">Add Note</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentReports;