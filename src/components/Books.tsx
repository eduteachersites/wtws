import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCourses } from "@/hooks/useLocalStorage";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Book, Save, Edit, Trash2 } from "lucide-react";

interface BookItem {
  id: string;
  title: string;
  author: string;
  description: string;
  courseId: string;
  courseTitle: string;
  createdAt: string; // ISO
}

const storageKey = "wtws-books";

export default function Books() {
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    pageTitle: isFR ? "Livres" : "Books",
    description: isFR ? "Enregistrez des livres liés à un cours et gérez-les." : "Save books linked to a course and manage them.",
    add: isFR ? "Ajouter un livre" : "Add Book",
    nameLabel: isFR ? "Titre du livre" : "Book title",
    namePh: isFR ? "ex.: Le Petit Prince" : "e.g., The Little Prince",
    authorLabel: isFR ? "Auteur" : "Author",
    authorPh: isFR ? "ex.: Antoine de Saint-Exupéry" : "e.g., Antoine de Saint-Exupéry",
    descLabel: isFR ? "Description (courte)" : "Short description",
    courseLabel: isFR ? "Cours" : "Course",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    cancel: isFR ? "Annuler" : "Cancel",
    needCourse: isFR ? "Vous devez d'abord créer un cours." : "You need to create a course first.",
    goCourses: isFR ? "Aller aux cours" : "Go to Courses",
    savedList: isFR ? "Livres enregistrés (par cours)" : "Saved Books (by course)",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
  } as const;

  const [courses] = useCourses();
  const [items, setItems] = useState<BookItem[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : { value: [] };
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.value) ? parsed.value : []);
      return arr as BookItem[];
    } catch {
      return [];
    }
  });

  const persist = (next: BookItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify({ value: next, timestamp: Date.now(), expiresAt: Date.now() + 3650*24*60*60*1000 }));
    } catch {}
  };

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [courseId, setCourseId] = useState<string>("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewItem, setViewItem] = useState<BookItem | null>(null);

  const sortedCourses = useMemo(() => (courses || []).slice().sort((a: any, b: any) => (a.title || "").localeCompare(b.title || "")), [courses]);

  const grouped = useMemo(() => {
    const map = new Map<string, { courseTitle: string; items: BookItem[] }>();
    for (const it of items) {
      const cid = it.courseId || "";
      const cTitle = (courses.find((c: any) => c.id === cid)?.title) || it.courseTitle || (isFR ? "Sans cours" : "No course");
      const key = `${cid}__${cTitle}`;
      if (!map.has(key)) map.set(key, { courseTitle: cTitle, items: [] });
      map.get(key)!.items.push(it);
    }
    const out = Array.from(map.entries()).map(([key, val]) => ({ key, ...val, items: val.items.slice().sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")) }));
    out.sort((a, b) => a.courseTitle.localeCompare(b.courseTitle));
    return out;
  }, [items, courses, isFR]);

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setCourseId("");
    setDescription("");
    setEditingId(null);
  };

  const saveItem = () => {
    if (!title.trim() || !author.trim() || !courseId) return;
    const courseTitle = (courses.find((c: any) => c.id === courseId)?.title) || "";
    if (editingId) {
      const next = (items || []).map((x) => x.id === editingId ? { ...x, title: title.trim(), author: author.trim(), description: description.trim(), courseId, courseTitle, createdAt: new Date().toISOString() } : x);
      persist(next);
    } else {
      const it: BookItem = { id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`, title: title.trim(), author: author.trim(), description: description.trim(), courseId, courseTitle, createdAt: new Date().toISOString() };
      const next = [it, ...(items || [])];
      persist(next);
    }
    resetForm();
  };

  const startEdit = (it: BookItem) => {
    setTitle(it.title);
    setAuthor(it.author);
    setCourseId(it.courseId);
    setDescription(it.description || "");
    setEditingId(it.id);
  };

  const removeItem = (id: string) => {
    const next = (items || []).filter((x) => x.id !== id);
    persist(next);
    if (editingId === id) setEditingId(null);
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2] flex items-center gap-2"><Book className="h-5 w-5" /> {L.pageTitle}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {(sortedCourses.length === 0) ? (
            <div className="p-4 border rounded bg-amber-50 text-amber-900 flex items-center justify-between">
              <div>{L.needCourse}</div>
              <a className="underline text-[#1877F2]" href={isFR ? "#/fr/courses" : "#/courses"}>{L.goCourses}</a>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <Label htmlFor="title">{L.nameLabel}</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={L.namePh} />
              </div>
              <div className="space-y-1">
                <Label htmlFor="author">{L.authorLabel}</Label>
                <Input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder={L.authorPh} />
              </div>
              <div className="space-y-1">
                <Label>{L.courseLabel}</Label>
                <Select value={courseId} onValueChange={(v) => setCourseId(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder={L.courseLabel} />
                  </SelectTrigger>
                  <SelectContent>
                    {sortedCourses.map((c: any) => (
                      <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label htmlFor="desc">{L.descLabel}</Label>
                <Textarea id="desc" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="flex gap-2 justify-end">
                {editingId && (
                  <Button type="button" variant="secondary" onClick={resetForm}>{L.cancel}</Button>
                )}
                <Button type="button" className="bg-[#1877F2] hover:bg-blue-700 text-white" onClick={saveItem} disabled={!title.trim() || !author.trim() || !courseId}>
                  <Save className="h-4 w-4 mr-2" /> {editingId ? L.update : L.save}
                </Button>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-blue-900 mb-2">{L.savedList}</h3>
            {(items || []).length === 0 ? (
              <p className="text-sm text-gray-500">{isFR ? "Aucun livre pour l'instant." : "No books yet."}</p>
            ) : (
              <div className="space-y-4">
                {grouped.map((g) => (
                  <div key={g.key} className="border rounded p-3">
                    <div className="text-sm font-semibold text-blue-900 mb-2">{g.courseTitle}</div>
                    <ul className="space-y-3">
                      {g.items.map((it) => (
                        <li key={it.id} className="border rounded p-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="font-semibold text-blue-900">{it.title}</div>
                              <div className="text-xs text-gray-600">{it.author}</div>
                              <div className="text-xs text-gray-600 mt-1">{new Date(it.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined)}</div>
                            </div>
                            <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                              <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>
                                {isFR ? "Voir" : "View"}
                              </Button>
                              <Button size="sm" variant="secondary" onClick={() => startEdit(it)}>
                                <Edit className="h-3 w-3 mr-1" /> {L.edit}
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => removeItem(it.id)}>
                                <Trash2 className="h-3 w-3 mr-1" /> {L.delete}
                              </Button>
                            </div>
                          </div>
                          {it.description && (<p className="text-sm text-gray-700 mt-2 whitespace-pre-wrap">{it.description}</p>)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.title}</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-600 mb-2">{viewItem ? new Date(viewItem.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined) : ''}</div>
          <div className="space-y-2">
            <div className="text-sm text-blue-950">
              <span className="font-semibold">{L.authorLabel}: </span>
              {viewItem?.author}
            </div>
            <div className="text-sm text-blue-950">
              <span className="font-semibold">{L.courseLabel}: </span>
              {(courses.find((c: any) => c.id === (viewItem as any)?.courseId)?.title) || (viewItem as any)?.courseTitle}
            </div>
            {viewItem?.description && (<p className="whitespace-pre-wrap text-sm">{viewItem.description}</p>)}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}