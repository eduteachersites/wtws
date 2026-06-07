import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PlusCircle, Eye, Edit, Trash2 } from "lucide-react";
import { useCourses } from "@/hooks/useLocalStorage";
import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, HeadingLevel, TextRun } from "docx";
import { jsPDF } from "jspdf";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

// Helper to count words in rich HTML content
function countWordsFromHTML(html: string): number {
  const text = (html || "")
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

// Convert HTML to plain text with line breaks for exporting
function htmlToPlainText(html: string): string {
  let s = html || "";
  s = s.replace(/<br\s*\/>/gi, "\n");
  s = s.replace(/<br\s*>/gi, "\n");
  s = s.replace(/<\/(p|div)>/gi, "\n\n");
  s = s.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "");
  s = s.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "");
  s = s.replace(/<[^>]+>/g, "");
  s = s.replace(/&nbsp;/g, " ");
  s = s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
  return s.trim();
}

type TestItem = {
  id: string;
  html: string;
  createdAt: number;
  updatedAt?: number;
  wordCount?: number;
  courseId?: string;
  courseName?: string;
  topic?: string;
  date?: string; // ISO string (yyyy-mm-dd)
};

export default function Tests() {
  // Courses for association
  const [courses] = useCourses();

  // Storage
  const [items, setItems] = useLocalStorage<TestItem[]>("tests_items", []);

  // UI state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingId, setViewingId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form state
  const [courseId, setCourseId] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [draftHtml, setDraftHtml] = useState<string>("");
  const [words, setWords] = useState(0);
  const limit = 2000;
  const ref = useRef<HTMLDivElement | null>(null);
  const { toast } = useToast();

  // i18n (auto based on FR path)
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    title: isFR ? "Tests" : "Tests",
    addNew: isFR ? "Ajouter un test" : "Add New Test",
    description: isFR ? "Tapez votre test ou collez-le depuis Microsoft Word" : "Type your test or paste it from Microsoft Word",
    previouslySaved: isFR ? "Tests précédents" : "Previous tests",
    course: isFR ? "Cours" : "Course",
    selectCourse: isFR ? "Sélectionner un cours" : "Select a course",
    topic: isFR ? "Sujet du test" : "Test Topic",
    testDate: isFR ? "Date du test" : "Test Date",
    view: isFR ? "Voir" : "View",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    deletedTitle: isFR ? "Supprimé" : "Deleted",
    deletedDesc: isFR ? "Test supprimé." : "Test removed.",
    editing: isFR ? "Modifier le test" : "Edit Test",
    creating: isFR ? "Nouveau test" : "New Test",
    placeholder: isFR ? "Collez votre test ici..." : "Paste your test here...",
    wordsLabel: isFR ? "mots" : "words",
    cancel: isFR ? "Annuler" : "Cancel",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    clear: isFR ? "Effacer" : "Clear",
    updatedTitle: isFR ? "Mis à jour" : "Updated",
    updatedDesc: isFR ? "Votre test a été mis à jour." : "Your test has been updated.",
    savedTitle: isFR ? "Enregistré" : "Saved",
    savedDesc: isFR ? "Votre test a été enregistré." : "Your test has been saved.",
    noTests: isFR ? "Aucun test pour le moment." : "No tests yet.",
    exportLabel: isFR ? "Exporter" : "Export",
    docx: "DOCX",
    txt: "TXT",
    pdf: "PDF",
  } as const;

  useEffect(() => {
    setWords(countWordsFromHTML(draftHtml || ""));
  }, [draftHtml]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const next = (e.target as HTMLDivElement).innerHTML;
    const nextWords = countWordsFromHTML(next);
    if (nextWords <= limit) {
      setDraftHtml(next);
    } else {
      if (ref.current) ref.current.innerHTML = draftHtml || "";
    }
  };

  const handleClear = () => {
    setDraftHtml("");
    if (ref.current) ref.current.innerHTML = "";
  };

  const startCreate = () => {
    setEditingId(null);
    setCourseId("");
    setTopic("");
    setDate("");
    setDraftHtml("");
    if (ref.current) ref.current.innerHTML = "";
    setIsDialogOpen(true);
  };

  const startEdit = (it: TestItem) => {
    setEditingId(it.id);
    setCourseId(it.courseId || "");
    setTopic(it.topic || "");
    setDate(it.date || "");
    const html = it.html || "";
    setDraftHtml(html);
    if (ref.current) ref.current.innerHTML = html;
    setIsDialogOpen(true);
  };

  const saveItem = () => {
    const selected = courses.find((c: any) => c.id === courseId);
    const courseName = selected?.title || "";

    if (!courseId) return alert(isFR ? "Veuillez sélectionner un cours" : "Please select a course");
    if (!date) return alert(isFR ? "Veuillez choisir la date du test" : "Please choose the test date");

    if (editingId) {
      setItems((prev) => (prev || []).map((x) =>
        x.id === editingId
          ? {
              ...x,
              html: draftHtml || "",
              wordCount: words,
              courseId,
              courseName,
              topic,
              date,
              updatedAt: Date.now(),
            }
          : x,
      ));
      toast({ title: L.updatedTitle, description: L.updatedDesc });
    } else {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const newItem: TestItem = {
        id,
        html: draftHtml || "",
        createdAt: Date.now(),
        updatedAt: Date.now(),
        wordCount: words,
        courseId,
        courseName,
        topic,
        date,
      };
      setItems((prev) => [newItem, ...(prev || [])]);
      toast({ title: L.savedTitle, description: L.savedDesc });
    }

    setIsDialogOpen(false);
    setEditingId(null);
    handleClear();
  };

  const handleDelete = (id: string) => {
    setItems((prev) => (prev || []).filter((x) => x.id !== id));
    toast({ title: L.deletedTitle, description: L.deletedDesc });
    if (editingId === id) {
      setEditingId(null);
      handleClear();
    }
  };

  // Export helpers
  const makeFileBaseName = (it: TestItem) => {
    const datePart = it.date ? new Date(it.date).toISOString().slice(0, 10) : new Date(it.createdAt).toISOString().slice(0, 10);
    const topic = (it.topic || (isFR ? "test" : "test")).replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-").toLowerCase();
    return `${datePart}-${topic || "test"}`;
  };

  const exportAsTxt = (it: TestItem) => {
    const text = htmlToPlainText(it.html);
    const header = [
      (it.topic || "Test"),
      `${isFR ? "Cours" : "Course"}: ${it.courseName || ""}`,
      `${isFR ? "Date" : "Date"}: ${it.date || ""}`,
      "",
    ].join("\n");
    const file = new Blob([header + text + "\n"], { type: "text/plain;charset=utf-8" });
    saveAs(file, `${makeFileBaseName(it)}.txt`);
  };

  const exportAsDocx = async (it: TestItem) => {
    const text = htmlToPlainText(it.html);
    const paragraphs: Paragraph[] = [];
    paragraphs.push(new Paragraph({ text: it.topic || "Test", heading: HeadingLevel.HEADING_1 }));
    if (it.courseName) paragraphs.push(new Paragraph({ text: `${isFR ? "Cours" : "Course"}: ${it.courseName}` }));
    if (it.date) paragraphs.push(new Paragraph({ text: `${isFR ? "Date" : "Date"}: ${it.date}` }));
    paragraphs.push(new Paragraph({ text: "" }));
    (text.split(/\n+/).filter(Boolean)).forEach((line) => {
      paragraphs.push(new Paragraph({ children: [new TextRun({ text: line })] }));
    });

    const doc = new Document({ sections: [{ properties: {}, children: paragraphs }] });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${makeFileBaseName(it)}.docx`);
  };

  const exportAsPdf = (it: TestItem) => {
    const text = htmlToPlainText(it.html);
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 40;
    let y = margin;

    doc.setFontSize(18);
    doc.text(it.topic || "Test", margin, y);
    y += 24;

    doc.setFontSize(11);
    const meta: string[] = [];
    if (it.courseName) meta.push(`${isFR ? "Cours" : "Course"}: ${it.courseName}`);
    if (it.date) meta.push(`${isFR ? "Date" : "Date"}: ${it.date}`);
    if (meta.length) {
      meta.forEach((m) => { doc.text(m, margin, y); y += 16; });
      y += 4;
    }

    doc.setFontSize(12);
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - margin * 2;
    const lines = doc.splitTextToSize(text, maxWidth);
    lines.forEach((line: string) => {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += 16;
    });

    doc.save(`${makeFileBaseName(it)}.pdf`);
  };

  const viewing = items.find((x) => x.id === viewingId);

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#1877F2]">{L.title}</h1>
          <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={startCreate}>
            <PlusCircle className="mr-2 h-4 w-4" />
            {L.addNew}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">{L.previouslySaved}</CardTitle>
            <CardDescription>{L.description}</CardDescription>
          </CardHeader>
          <CardContent>
            {(!items || items.length === 0) ? (
              <div className="text-sm text-gray-500">{L.noTests}</div>
            ) : (
              <div className="divide-y">
                {items.map((it) => (
                  <div key={it.id} className="py-3 flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 truncate">
                        {it.topic || (isFR ? "(Sans sujet)" : "(No topic)")}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {(it.courseName || (courses.find((c:any)=>c.id===it.courseId)?.title) || (isFR?"Cours inconnu":"Unknown course"))}
                        {it.date ? ` • ${new Date(it.date).toLocaleDateString(isFR?"fr-FR":undefined)}` : ""}
                      </div>
                    </div>
                    <div className="shrink-0 flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setViewingId(it.id)}>
                        <Eye className="h-4 w-4 mr-1" /> {L.view}
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => startEdit(it)}>
                        <Edit className="h-4 w-4 mr-1" /> {L.edit}
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="sm" variant="outline">{L.exportLabel}</Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => exportAsDocx(it)}>{L.docx}</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => exportAsTxt(it)}>{L.txt}</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => exportAsPdf(it)}>{L.pdf}</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      <Button size="sm" variant="destructive" onClick={() => handleDelete(it.id)}>
                        <Trash2 className="h-4 w-4 mr-1" /> {L.delete}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingId ? L.editing : L.creating}</DialogTitle>
            <DialogDescription>{L.description}</DialogDescription>
          </DialogHeader>

          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label>{L.course}</Label>
                <Select value={courseId} onValueChange={setCourseId}>
                  <SelectTrigger>
                    <SelectValue placeholder={L.selectCourse} />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course: any) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title} - {course.schoolName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>{L.topic}</Label>
                <Input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder={isFR?"Sujet":"Topic"} />
              </div>
              <div>
                <Label>{L.testDate}</Label>
                <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">{isFR?"Contenu du test":"Test Content"}</Label>
              <div
                ref={ref}
                onInput={handleInput}
                contentEditable
                suppressContentEditableWarning
                className="min-h-[300px] p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#1877F2] prose max-w-none"
                dangerouslySetInnerHTML={{ __html: draftHtml || `<p class='text-muted-foreground'>${L.placeholder}</p>` }}
              />
              <div className="flex items-center justify-between text-xs text-muted-foreground mt-2">
                <span>{words}/{limit} {L.wordsLabel}</span>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" onClick={handleClear}>{L.clear}</Button>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>{L.cancel}</Button>
            <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" type="button" onClick={saveItem}>
              {editingId ? L.update : L.save}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={!!viewingId} onOpenChange={(open) => !open && setViewingId(null)}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          {viewing && (
            <>
              <DialogHeader>
                <DialogTitle>{viewing.topic || L.view}</DialogTitle>
                <DialogDescription>
                  {(viewing.courseName || courses.find((c:any)=>c.id===viewing.courseId)?.title || L.course)}
                  {viewing.date ? ` • ${new Date(viewing.date).toLocaleDateString(isFR?"fr-FR":undefined)}` : ""}
                </DialogDescription>
              </DialogHeader>
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: viewing.html }} />
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}