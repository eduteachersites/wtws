import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCourses } from "@/hooks/useLocalStorage";

interface Entry {
  id: string;
  date: string; // ISO date string (yyyy-mm-dd)
  topic: string;
  course: string;
  notes: string;
  createdAt: number;
}

const CATEGORIES = [
  { slug: "social-emotional", en: "Social Emotional", fr: "Socioémotionnel" },
  { slug: "play-games", en: "Play/Games", fr: "Jeux" },
  { slug: "outdoors", en: "Outdoors", fr: "Plein air" },
  { slug: "arts", en: "Arts Integration", fr: "Intégration des arts" },
  { slug: "inquiry-based", en: "Inquiry Based", fr: "Apprentissage par enquête" },
  { slug: "stem", en: "STEM", fr: "STIM" },
] as const;

function countWords(text: string) {
  return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
}

// Add a safe date formatter to avoid crashes with legacy data missing createdAt
function safeFormatDateTime(locale: string | undefined, ts?: any) {
  try {
    if (!ts && ts !== 0) return null;
    const n = typeof ts === "string" ? Number(ts) : ts;
    const d = new Date(n);
    if (isNaN(d.getTime())) return null;
    return d.toLocaleString(locale);
  } catch {
    return null;
  }
}

export default function Opportunities() {
  const params = useParams();
  const slug = params.slug || "play-games";
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];

  const L = {
    title: isFR ? `Opportunités · ${category.fr}` : `Opportunities · ${category.en}`,
    description: isFR
      ? "Ajoutez une entrée avec date, sujet, cours et jusqu'à 1000 mots de notes."
      : "Add an entry with date, topic, course, and up to 1000 words of notes.",
    formTitle: isFR ? "Nouvelle entrée" : "New Entry",
    editTitle: isFR ? "Modifier l'entrée" : "Edit Entry",
    date: isFR ? "Date" : "Date",
    topic: isFR ? "Sujet" : "Topic",
    course: isFR ? "Cours" : "Course",
    notes: isFR ? "Notes (jusqu'à 1000 mots)" : "Notes (up to 1000 words)",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    previouslySaved: isFR ? "Entrées précédentes" : "Previously saved entries",
    delete: isFR ? "Supprimer" : "Delete",
    edit: isFR ? "Modifier" : "Edit",
    words: isFR ? "mots" : "words",
    empty: isFR ? "Aucune entrée enregistrée pour le moment." : "No saved entries yet.",
  } as const;

  const storageKey = `wtws-opportunities-${slug}`;
  const [items, setItems] = useLocalStorage<Entry[]>(storageKey, []);
  const [courses] = useCourses();
  // Normalize courses to support legacy string arrays and object arrays
  const courseList: any[] = Array.isArray(courses) ? courses : [];

  const [date, setDate] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [course, setCourse] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const wordCount = useMemo(() => countWords(notes), [notes]);
  const limit = 1000;

  const resetForm = () => {
    setDate("");
    setTopic("");
    setCourse("");
    setNotes("");
    setEditingId(null);
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>{L.title}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {slug === "social-emotional" && (
            <div className="space-y-3">
              <div className="text-sm font-semibold text-blue-900/80">CASEL 5 Framework</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                {[
                  { title: "Self-Awareness", subtitle: "Intrapersonal Focus", color: "from-blue-50 to-blue-100 border-blue-200" },
                  { title: "Self-Management", subtitle: "Intrapersonal Focus", color: "from-blue-50 to-blue-100 border-blue-200" },
                  { title: "Social Awareness", subtitle: "Interpersonal Focus", color: "from-blue-50 to-blue-100 border-blue-200" },
                  { title: "Relationship Skills", subtitle: "Interpersonal Focus", color: "from-blue-50 to-blue-100 border-blue-200" },
                  { title: "Responsible Decision-Making", subtitle: "Inter and Intrapersonal", color: "from-blue-50 to-blue-100 border-blue-200" },
                ].map((c) => (
                  <div key={c.title} className={`rounded-md border p-4 bg-gradient-to-br ${c.color}`}>
                    <div className="text-sm font-bold text-blue-900">{c.title}</div>
                    <div className="text-xs text-blue-900/80 mt-1">{c.subtitle}</div>
                  </div>
                ))}
              </div>
              <Separator />
            </div>
          )}

          <div className="rounded-md border border-amber-400 bg-amber-100 p-3 text-sm font-semibold text-amber-900">
            {editingId ? L.editTitle : L.formTitle}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="topic">{L.topic}</Label>
              <Input
                id="topic"
                placeholder={isFR ? "Sujet..." : "Topic..."}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">{L.date}</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="course">{L.course}</Label>
              <Select value={course} onValueChange={(v) => setCourse(v)}>
                <SelectTrigger id="course">
                  <SelectValue placeholder={isFR ? "Sélectionner un cours" : "Select a course"} />
                </SelectTrigger>
                <SelectContent>
                  {courseList.length === 0 ? (
                    <SelectItem disabled value="">{isFR ? "Aucun cours" : "No courses available"}</SelectItem>
                  ) : (
                    courseList.map((c: any) => {
                      const title = typeof c === "string" ? c : (c?.title ?? c?.name ?? "");
                      if (!title) return null;
                      const key = typeof c === "string" ? c : (c?.id ?? title);
                      return (
                        <SelectItem key={key} value={title}>
                          {title}
                        </SelectItem>
                      );
                    })
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{L.notes}</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => {
                const next = e.target.value;
                if (countWords(next) <= limit) setNotes(next);
              }}
              className="min-h-[220px]"
              placeholder={isFR ? "Saisir vos notes..." : "Enter your notes..."}
            />
            <div className="text-sm text-muted-foreground">{wordCount}/{limit} {L.words}</div>
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <Button variant="secondary" type="button" onClick={resetForm}>
                {isFR ? "Annuler" : "Cancel"}
              </Button>
            )}
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              type="button"
              onClick={() => {
                const entry: Entry = {
                  id: editingId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                  date: date || new Date().toISOString().slice(0, 10),
                  topic: topic.trim(),
                  course: course.trim(),
                  notes: notes.trim(),
                  createdAt: Date.now(),
                };
                if (editingId) {
                  setItems((prev) => (prev || []).map((x) => x.id === editingId ? entry : x));
                } else {
                  setItems((prev) => [entry, ...(prev || [])]);
                }
                resetForm();
              }}
            >
              {editingId ? L.update : L.save}
            </Button>
          </div>

          <Separator className="my-4" />

          <div className="space-y-3">
            <div className="text-sm font-semibold text-blue-900/80">{L.previouslySaved}</div>
            {(!items || items.length === 0) ? (
              <div className="text-sm text-muted-foreground">{L.empty}</div>
            ) : (
              <div className="space-y-3">
                {(items || []).map((it) => (
                  <div key={it.id} className="p-3 rounded border border-blue-200 bg-blue-50">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-blue-950">
                          {it.date} • {it.topic || (isFR ? "(Sans sujet)" : "(No topic)")} • {it.course || (isFR ? "(Sans cours)" : "(No course)")}
                        </div>
                        <div className="text-sm whitespace-pre-wrap text-blue-900/90 mt-1">{it.notes}</div>
                        <div className="text-xs text-blue-900/70 mt-2">
                          {safeFormatDateTime(isFR ? 'fr-FR' : undefined, (it as any).createdAt) || ""}
                        </div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        <Button size="sm" variant="secondary" onClick={() => {
                          setEditingId(it.id);
                          setDate(it.date);
                          setTopic(it.topic);
                          setCourse(it.course);
                          setNotes(it.notes);
                        }}>{L.edit}</Button>
                        <Button size="sm" variant="destructive" onClick={() => {
                          setItems((prev) => (prev || []).filter((x) => x.id !== it.id));
                        }}>{L.delete}</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}