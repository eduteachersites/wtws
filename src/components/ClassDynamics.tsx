import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCourses, useLocalStorage } from "@/hooks/useLocalStorage";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Download, Trash2 } from "lucide-react";

interface ClassDynamicsNote {
  id: string;
  courseId: string;
  courseName: string;
  date: string; // YYYY-MM-DD
  content: string;
  createdAt: string;
  updatedAt: string;
}

const MAX_WORDS = 1000;

export default function ClassDynamics() {
  const [courses] = useCourses();
  // Normalize courses list to support legacy string arrays and object arrays
  const courseList: any[] = Array.isArray(courses) ? courses : [];
  const [notes, setNotes] = useLocalStorage<ClassDynamicsNote[]>(
    "wtws-class-dynamics",
    []
  );

  const [courseId, setCourseId] = useState<string>(() => {
    if (!Array.isArray(courseList) || courseList.length === 0) return "";
    const first: any = courseList[0];
    return typeof first === "string" ? first : (first?.id ?? first?.title ?? "");
  });
  const selectedCourse = useMemo(() => {
    return courseList.find((c: any) => (typeof c === "string" ? c : (c?.id ?? c?.title ?? "")) === courseId);
  }, [courseList, courseId]);
  const courseName = useMemo(() => {
    const c: any = selectedCourse;
    if (!c) return "";
    return typeof c === "string" ? c : (c?.title ?? c?.name ?? "");
  }, [selectedCourse]);

  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    content: "",
  });
  const [dateError, setDateError] = useState<string | null>(null);

  // Keep courseId in sync with first available course if empty
  useEffect(() => {
    if (!courseId && courseList.length > 0) {
      const first: any = courseList[0];
      setCourseId(typeof first === "string" ? first : (first?.id ?? first?.title ?? ""));
    }
  }, [courseList, courseId]);

  const isValidDate = (d: string) => {
    return !!d && !isNaN(new Date(d).getTime());
  };

  // Auto-remove any notes with invalid dates
  useEffect(() => {
    const current = notes || [];
    const cleaned = current.filter((n) => isValidDate(n.date));
    if (cleaned.length !== current.length) {
      setNotes(cleaned);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);

  const wordCount = useMemo(() => {
    const trimmed = formData.content.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }, [formData.content]);

  // Fallback-safe id generator (older browsers might not support crypto.randomUUID)
  const genId = () => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2));

  const handleSaveNote = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!courseId) return;
    if (wordCount > MAX_WORDS) return;
    if (!isValidDate(formData.date)) {
      setDateError("Please choose a valid date.");
      return;
    }

    const payload: ClassDynamicsNote = {
      id: genId(),
      courseId,
      courseName: courseName || "",
      date: formData.date,
      content: formData.content.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes([payload, ...(notes || [])]);
    setFormData({ date: new Date().toISOString().split("T")[0], content: "" });
    setDateError(null);
    setIsAdding(false);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((notes || []).filter((n) => n.id !== id));
  };

  // Export helpers (dynamic import to avoid runtime import issues)
  const exportToDocx = async (note: ClassDynamicsNote) => {
    const [{ Document, Packer, Paragraph, TextRun, HeadingLevel }, { saveAs }] = await Promise.all([
      import("docx"),
      import("file-saver"),
    ]);
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({ text: "Class Dynamics Note", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({
              children: [
                new TextRun({ text: "Course: ", bold: true }),
                new TextRun(note.courseName || ""),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Date: ", bold: true }),
                new TextRun(new Date(note.date).toLocaleDateString()),
              ],
            }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "Notes", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ text: note.content }),
          ],
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `class-dynamics-${note.courseName || "course"}-${note.date}.docx`);
  };

  const exportToTxt = async (note: ClassDynamicsNote) => {
    const { saveAs } = await import("file-saver");
    const content = `
CLASS DYNAMICS NOTE
===================

Course: ${note.courseName}
Date: ${new Date(note.date).toLocaleDateString()}

NOTES
-----
${note.content}
`;
    const blob = new Blob([content.trim()], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `class-dynamics-${note.courseName || "course"}-${note.date}.txt`);
  };

  const exportToPdf = async (note: ClassDynamicsNote) => {
    const { default: jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    let y = 20;
    const add = (text: string, size: number, bold = false) => {
      doc.setFontSize(size);
      doc.setFont(undefined, bold ? "bold" : "normal");
      const lines = doc.splitTextToSize(text, 170);
      doc.text(lines, 20, y);
      y += lines.length * (size * 0.5) + 6;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    };
    add("Class Dynamics Note", 18, true);
    add(`Course: ${note.courseName}`, 12);
    add(`Date: ${new Date(note.date).toLocaleDateString()}`, 12);
    y += 4;
    add("Notes", 14, true);
    add(note.content, 11);
    doc.save(`class-dynamics-${note.courseName || "course"}-${note.date}.pdf`);
  };

  const courseNotes = useMemo(() => {
    return (notes || []).filter((n) => n.courseId === courseId).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }, [notes, courseId]);

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Class Dynamics</CardTitle>
          <CardDescription>
            Info to leave for substitute teachers and other info about the dynamics of this class.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Notes Section */}
          <div>
            <h3 className="text-lg font-semibold text-[#1877F2] mb-2">Add Notes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="course-select">Course</Label>
                <Select value={courseId} onValueChange={(v) => setCourseId(v)}>
                  <SelectTrigger id="course-select">
                    <SelectValue placeholder="Select course" />
                  </SelectTrigger>
                  <SelectContent>
                    {courseList.length === 0 ? (
                      <SelectItem disabled value="">No courses available</SelectItem>
                    ) : (
                      courseList.map((c: any) => {
                        const title = typeof c === "string" ? c : (c?.title ?? c?.name ?? "");
                        if (!title) return null;
                        const val = typeof c === "string" ? c : (c?.id ?? title);
                        return (
                          <SelectItem key={val} value={val}>
                            {title}
                          </SelectItem>
                        );
                      })
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end justify-end">
                {!isAdding ? (
                  <Button
                    type="button"
                    onClick={() => setIsAdding(true)}
                    disabled={!courseId}
                    className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  >
                    Add Note
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAdding(false)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>

            {isAdding && (
              <Card className="mt-3 border-[#1877F2]">
                <CardHeader>
                  <CardTitle className="text-[#1877F2]">New Class Dynamics Note</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSaveNote} className="space-y-3">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => { setFormData({ ...formData, date: e.target.value }); setDateError(null); }}
                        required
                      />
                      {dateError && <p className="text-xs text-red-500 mt-1">{dateError}</p>}
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <Label htmlFor="content">Notes (up to {MAX_WORDS} words)</Label>
                        <span className={`text-xs ${wordCount > MAX_WORDS ? "text-red-500" : "text-gray-500"}`}>{wordCount}/{MAX_WORDS}</span>
                      </div>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Class routines, key students, group dynamics, seating notes, accommodations, etc."
                        rows={8}
                        required
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white" disabled={wordCount > MAX_WORDS}>
                        Add Note
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Previously Saved Notes Section */}
          <div className="pt-2">
            <h3 className="text-lg font-semibold text-[#1877F2] mb-2">Previously Saved Notes</h3>
            <div className="space-y-3">
              {courseNotes.length === 0 ? (
                <Card>
                  <CardContent className="py-6 text-center text-gray-500">No notes for this course yet.</CardContent>
                </Card>
              ) : (
                courseNotes.map((n) => (
                  <Card key={n.id} className="border-l-4 border-l-[#42B72A]">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-[#1877F2] text-lg">Class Dynamics Note</CardTitle>
                          <p className="text-sm text-gray-500 mt-1">{new Date(n.date).toLocaleDateString()}</p>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">View</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Class Dynamics Note</DialogTitle>
                                <DialogDescription>
                                  {(typeof selectedCourse === 'string' ? selectedCourse : (selectedCourse as any)?.title) || n.courseName} • {new Date(n.date).toLocaleDateString()}
                                </DialogDescription>
                              </DialogHeader>
                              <div className="text-gray-700 whitespace-pre-wrap">
                                {n.content}
                              </div>
                            </DialogContent>
                          </Dialog>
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
                                  Are you sure you want to delete this note? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction className="bg-red-500 hover:bg-red-600" onClick={() => handleDeleteNote(n.id)}>Delete</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 whitespace-pre-wrap">{n.content.length > 280 ? `${n.content.slice(0, 280)}…` : n.content}</p>
                      <div className="mt-4 pt-4 border-t space-y-2">
                        <p className="text-sm font-semibold text-gray-700">Export as:</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1" onClick={() => exportToDocx(n)}>
                            <Download className="mr-1 h-3 w-3" /> .docx
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1" onClick={() => exportToTxt(n)}>
                            <Download className="mr-1 h-3 w-3" /> .txt
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1" onClick={() => exportToPdf(n)}>
                            <Download className="mr-1 h-3 w-3" /> .pdf
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}