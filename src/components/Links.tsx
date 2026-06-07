import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useCourses } from "@/hooks/useLocalStorage";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link2, Save, Plus, ExternalLink, Trash2, Edit } from "lucide-react";

interface LinkItem {
  id: string;
  title: string;
  url: string;
  courseId: string;
  courseTitle: string;
  notes?: string;
  createdAt: string; // ISO
}

const storageKey = "wtws-links";

export default function Links() {
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    pageTitle: isFR ? "Liens" : "Links",
    description: isFR ? "Enregistrez des liens associés à un cours et gérez-les." : "Save links attached to a course and manage them.",
    add: isFR ? "Ajouter un lien" : "Add Link",
    nameLabel: isFR ? "Titre" : "Title",
    namePh: isFR ? "ex.: Ressource vidéo de fractions" : "e.g., Fractions video resource",
    urlLabel: isFR ? "URL" : "URL",
    urlPh: isFR ? "https://exemple.com/ressource" : "https://example.com/resource",
    courseLabel: isFR ? "Cours" : "Course",
    notesLabel: isFR ? "Notes (facultatif)" : "Notes (optional)",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    cancel: isFR ? "Annuler" : "Cancel",
    needCourse: isFR ? "Vous devez d'abord créer un cours." : "You need to create a course first.",
    goCourses: isFR ? "Aller aux cours" : "Go to Courses",
    savedList: isFR ? "Liens enregistrés" : "Saved Links",
    view: isFR ? "Voir" : "View",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    byCourse: isFR ? "Par cours" : "By course",
  } as const;

  const [courses] = useCourses();
  const [items, setItems] = useState<LinkItem[]>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : { value: [] };
      const arr = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.value) ? parsed.value : []);
      return arr as LinkItem[];
    } catch {
      return [];
    }
  });

  const persist = (next: LinkItem[]) => {
    setItems(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify({ value: next, timestamp: Date.now(), expiresAt: Date.now() + 3650*24*60*60*1000 }));
    } catch {}
  };

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [courseId, setCourseId] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewItem, setViewItem] = useState<LinkItem | null>(null);
  const selectedCourse = useMemo(() => courses.find((c: any) => c.id === courseId), [courses, courseId]);

  const sortedCourses = useMemo(() => (courses || []).slice().sort((a: any, b: any) => (a.title || "").localeCompare(b.title || "")), [courses]);

  const grouped = useMemo(() => {
    const map = new Map<string, { courseTitle: string; items: LinkItem[] }>();
    for (const it of items) {
      const cid = it.courseId || "";
      const cTitle = (courses.find((c: any) => c.id === cid)?.title) || it.courseTitle || (isFR ? "Sans cours" : "No course");
      const key = `${cid}__${cTitle}`;
      if (!map.has(key)) map.set(key, { courseTitle: cTitle, items: [] });
      map.get(key)!.items.push(it);
    }
    // sort each group by createdAt desc
    const out = Array.from(map.entries()).map(([key, val]) => ({ key, ...val, items: val.items.slice().sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")) }));
    // sort groups by courseTitle
    out.sort((a, b) => a.courseTitle.localeCompare(b.courseTitle));
    return out;
  }, [items, courses, isFR]);

  const validUrl = (u: string) => /^https?:\/\//i.test(u.trim());

  const resetForm = () => {
    setTitle("");
    setUrl("");
    setCourseId("");
    setNotes("");
    setEditingId(null);
  };

  const saveItem = () => {
    if (!title.trim() || !validUrl(url) || !courseId) return;
    const courseTitle = selectedCourse?.title || "";
    if (editingId) {
      const next = (items || []).map((x) => x.id === editingId ? { ...x, title: title.trim(), url: url.trim(), courseId, courseTitle, notes: notes.trim(), createdAt: new Date().toISOString() } : x);
      persist(next);
    } else {
      const it: LinkItem = { id: `${Date.now()}-${Math.random().toString(36).slice(2,8)}`, title: title.trim(), url: url.trim(), courseId, courseTitle, notes: notes.trim(), createdAt: new Date().toISOString() };
      const next = [it, ...(items || [])];
      persist(next);
    }
    resetForm();
  };

  const startEdit = (it: LinkItem) => {
    setTitle(it.title);
    setUrl(it.url);
    setCourseId(it.courseId);
    setNotes(it.notes || "");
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
          <CardTitle className="text-[#1877F2] flex items-center gap-2"><Link2 className="h-5 w-5" /> {L.pageTitle}</CardTitle>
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
                <Label htmlFor="url">{L.urlLabel}</Label>
                <Input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={L.urlPh} />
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
                <Label htmlFor="notes">{L.notesLabel}</Label>
                <Textarea id="notes" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
              <div className="flex gap-2 justify-end">
                {editingId && (
                  <Button type="button" variant="secondary" onClick={resetForm}>{L.cancel}</Button>
                )}
                <Button type="button" className="bg-[#1877F2] hover:bg-blue-700 text-white" onClick={saveItem} disabled={!title.trim() || !validUrl(url) || !courseId}>
                  <Save className="h-4 w-4 mr-2" /> {editingId ? L.update : L.save}
                </Button>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-blue-900 mb-2">{L.savedList}</h3>
            {(items || []).length === 0 ? (
              <p className="text-sm text-gray-500">{isFR ? "Aucun lien pour l'instant." : "No links yet."}</p>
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
                              <a href={it.url} target="_blank" rel="noreferrer" className="text-xs text-[#1877F2] hover:underline inline-flex items-center gap-1">
                                <ExternalLink className="h-3 w-3" /> {it.url}
                              </a>
                              <div className="text-xs text-gray-600 mt-1">{new Date(it.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined)}</div>
                            </div>
                            <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                              <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>{L.view}</Button>
                              <Button size="sm" variant="secondary" onClick={() => startEdit(it)}>
                                <Edit className="h-3 w-3 mr-1" /> {L.edit}
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => removeItem(it.id)}>
                                <Trash2 className="h-3 w-3 mr-1" /> {L.delete}
                              </Button>
                            </div>
                          </div>
                          {it.notes && (<p className="text-sm text-gray-700 mt-2 whitespace-pre-wrap">{it.notes}</p>)}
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
              <span className="font-semibold">{L.courseLabel}: </span>
              {(courses.find((c: any) => c.id === (viewItem as any)?.courseId)?.title) || (viewItem as any)?.courseTitle}
            </div>
            <a className="text-[#1877F2] hover:underline inline-flex items-center gap-1" href={viewItem?.url} target="_blank" rel="noreferrer">
              <ExternalLink className="h-4 w-4" /> {viewItem?.url}
            </a>
            {viewItem?.notes && (<p className="whitespace-pre-wrap text-sm">{viewItem.notes}</p>)}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}