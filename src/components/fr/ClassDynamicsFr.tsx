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

export default function ClassDynamicsFr() {
  const [courses] = useCourses();
  // Normaliser les cours pour supporter les anciens tableaux de chaînes et les objets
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

  // Générateur d'id compatible anciens navigateurs
  const genId = () => (globalThis.crypto?.randomUUID ? globalThis.crypto.randomUUID() : Math.random().toString(36).slice(2));

  useEffect(() => {
    if (!courseId && courseList.length > 0) {
      const first: any = courseList[0];
      setCourseId(typeof first === "string" ? first : (first?.id ?? first?.title ?? ""));
    }
  }, [courseList, courseId]);

  const isValidDate = (d: string) => {
    return !!d && !isNaN(new Date(d).getTime());
  };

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

  const handleSaveNote = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!courseId) return;
    if (wordCount > MAX_WORDS) return;
    if (!isValidDate(formData.date)) {
      setDateError("Veuillez choisir une date valide.");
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

  // Exports (imports dynamiques)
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
            new Paragraph({ text: "Note de dynamique de classe", heading: HeadingLevel.HEADING_1 }),
            new Paragraph({
              children: [
                new TextRun({ text: "Cours : ", bold: true }),
                new TextRun(note.courseName || ""),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({ text: "Date : ", bold: true }),
                new TextRun(new Date(note.date).toLocaleDateString("fr-FR")),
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
    saveAs(blob, `class-dynamics-${note.courseName || "cours"}-${note.date}.docx`);
  };

  const exportToTxt = async (note: ClassDynamicsNote) => {
    const { saveAs } = await import("file-saver");
    const content = `
NOTE DE DYNAMIQUE DE CLASSE
===========================

Cours : ${note.courseName}
Date : ${new Date(note.date).toLocaleDateString('fr-FR')}

NOTES
-----
${note.content}
`;
    const blob = new Blob([content.trim()], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `class-dynamics-${note.courseName || "cours"}-${note.date}.txt`);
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
    add("Note de dynamique de classe", 18, true);
    add(`Cours : ${note.courseName}`, 12);
    add(`Date : ${new Date(note.date).toLocaleDateString('fr-FR')}`, 12);
    y += 4;
    add("Notes", 14, true);
    add(note.content, 11);
    doc.save(`class-dynamics-${note.courseName || "cours"}-${note.date}.pdf`);
  };

  const courseNotes = useMemo(() => {
    return (notes || [])
      .filter((n) => n.courseId === courseId)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }, [notes, courseId]);

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Dynamique de classe</CardTitle>
          <CardDescription>
            Infos à laisser aux enseignants remplaçants et autres informations sur la dynamique de cette classe.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Section Ajouter des notes */}
          <div>
            <h3 className="text-lg font-semibold text-[#1877F2] mb-2">Ajouter des notes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="course-select">Cours</Label>
                <Select value={courseId} onValueChange={(v) => setCourseId(v)}>
                  <SelectTrigger id="course-select">
                    <SelectValue placeholder="Sélectionner un cours" />
                  </SelectTrigger>
                  <SelectContent>
                    {courseList.length === 0 ? (
                      <SelectItem disabled value="">Aucun cours disponible</SelectItem>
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
                    Ajouter une note
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAdding(false)}
                  >
                    Annuler
                  </Button>
                )}
              </div>
            </div>

            {isAdding && (
              <Card className="mt-3 border-[#1877F2]">
                <CardHeader>
                  <CardTitle className="text-[#1877F2]">Nouvelle note de dynamique de classe</CardTitle>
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
                        <Label htmlFor="content">Notes (jusqu'à {MAX_WORDS} mots)</Label>
                        <span className={`text-xs ${wordCount > MAX_WORDS ? "text-red-500" : "text-gray-500"}`}>{wordCount}/{MAX_WORDS}</span>
                      </div>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Routines de classe, élèves clés, dynamique de groupe, placement, accommodements, etc."
                        rows={8}
                        required
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white" disabled={wordCount > MAX_WORDS}>
                        Ajouter une note
                      </Button>
                      <Button type="button" variant="outline" onClick={() => setIsAdding(false)}>
                        Annuler
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Section Notes enregistrées */}
          <div className="pt-2">
            <h3 className="text-lg font-semibold text-[#1877F2] mb-2">Notes enregistrées</h3>
            <div className="space-y-3">
              {courseNotes.length === 0 ? (
                <Card>
                  <CardContent className="py-6 text-center text-gray-500">Aucune note pour ce cours pour le moment.</CardContent>
                </Card>
              ) : (
                courseNotes.map((n) => (
                  <Card key={n.id} className="border-l-4 border-l-[#42B72A]">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-[#1877F2] text-lg">Note de dynamique de classe</CardTitle>
                          <p className="text-sm text-gray-500 mt-1">{new Date(n.date).toLocaleDateString('fr-FR')}</p>
                        </div>
                        <div className="flex gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">Voir</Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Note de dynamique de classe</DialogTitle>
                                <DialogDescription>
                                  {(typeof selectedCourse === 'string' ? selectedCourse : (selectedCourse as any)?.title) || n.courseName} • {new Date(n.date).toLocaleDateString('fr-FR')}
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
                                <AlertDialogTitle>Supprimer la note</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Êtes-vous sûr(e) de vouloir supprimer cette note ? Cette action est irréversible.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Annuler</AlertDialogCancel>
                                <AlertDialogAction className="bg-red-500 hover:bg-red-600" onClick={() => handleDeleteNote(n.id)}>Supprimer</AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 whitespace-pre-wrap">{n.content.length > 280 ? `${n.content.slice(0, 280)}…` : n.content}</p>
                      <div className="mt-4 pt-4 border-t space-y-2">
                        <p className="text-sm font-semibold text-gray-700">Exporter en :</p>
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