import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph } from "docx";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input as SearchInput } from "@/components/ui/input";

function countWords(text: string) {
  return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
}

// helpers
const dl = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
const ts = () => new Date().toISOString().replace(/[:T]/g, "-").split(".")[0];

type NoteItem = {
  id: string;
  topic?: string;
  text: string;
  createdAt: number;
};

export default function Notes() {
  const [notes, setNotes] = useLocalStorage<string>("notes_text", "");
  const [items, setItems] = useLocalStorage<NoteItem[]>("notes_items", []);
  const [notesDraft, setNotesDraft] = useState<string>(notes || "");
  const [topicDraft, setTopicDraft] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const limit = 1000;
  const words = useMemo(() => countWords(notesDraft || ""), [notesDraft]);
  const { toast } = useToast();
  const [viewItem, setViewItem] = useState<NoteItem | null>(null);
  const [query, setQuery] = useState("");

  // i18n (auto based on FR route)
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    title: isFR ? "Notes" : "Notes",
    description: isFR ? "Ajoutez des notes jusqu'à 1000 mots." : "Add notes up to 1000 words.",
    exportPrefix: isFR ? "Exporter la note en :" : "Export current note as:",
    previouslySaved: isFR ? "Enregistrés précédemment" : "Previously saved",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    deletedTitle: isFR ? "Supprimé" : "Deleted",
    deletedDesc: isFR ? "Note supprimée." : "Note removed.",
    editing: isFR ? "Modification de la note" : "Editing note",
    newItem: isFR ? "Nouvelle note" : "New note",
    topic: isFR ? "Sujet" : "Topic",
    topicPlaceholder: isFR ? "Quel est le sujet de cette note ?" : "What is this note about?",
    label: isFR ? "Vos notes" : "Your Notes",
    placeholder: isFR ? "Tapez ou collez vos notes ici..." : "Type or paste your notes here...",
    wordsLabel: isFR ? "mots" : "words",
    cancel: isFR ? "Annuler" : "Cancel",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    addTitle: isFR ? "Ajouter des notes" : "Add some notes",
    addDesc: isFR ? "Veuillez écrire quelque chose avant d'enregistrer." : "Please write something before saving.",
    updatedTitle: isFR ? "Mis à jour" : "Updated",
    updatedDesc: isFR ? "Note mise à jour." : "Note updated.",
    savedTitle: isFR ? "Enregistré" : "Saved",
    savedDesc: isFR ? "Vos notes ont été enregistrées." : "Your notes have been saved.",
  } as const;

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{L.title}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {items && items.length > 0 && (
            <div className="space-y-3 rounded-md border border-blue-400 bg-blue-100 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-blue-950">{L.previouslySaved}</div>
                <div className="flex items-center gap-2">
                  <SearchInput
                    placeholder={isFR ? "Rechercher des notes..." : "Search notes..."}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-[240px]"
                  />
                </div>
              </div>
              <div className="space-y-3">
                {(items || [])
                  .filter((it) => {
                    const q = query.trim().toLowerCase();
                    if (!q) return true;
                    return (
                      (it.topic || "").toLowerCase().includes(q) ||
                      (it.text || "").toLowerCase().includes(q)
                    );
                  })
                  .map((it) => (
                  <div key={it.id} className="p-3 rounded border border-blue-200 bg-white shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {it.topic && (
                          <div className="text-sm font-semibold text-blue-950 mb-1">{it.topic}</div>
                        )}
                        {/* show only preview line(s) with highlights */}
                        <div className="text-sm text-blue-900/90 line-clamp-2">
                          {(() => {
                            const q = query.trim();
                            const text = it.text || "";
                            if (!q) return text;
                            const re = new RegExp(`(${q.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")})`, "gi");
                            const parts = text.split(re);
                            return parts.map((part, i) => re.test(part) ? (
                              <mark key={i} className="bg-yellow-200">{part}</mark>
                            ) : (
                              <span key={i}>{part}</span>
                            ));
                          })()}
                        </div>
                        <div className="text-xs text-blue-900/70 mt-2">
                          {new Date(it.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined)}
                        </div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        {/* Per-item export buttons */}
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `note-${it.id}.txt`);
                        }}>TXT</Button>
                        <Button size="sm" variant="outline" onClick={async () => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                          const blob = await Packer.toBlob(doc);
                          dl(blob, `note-${it.id}.docx`);
                        }}>DOCX</Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          const pdf = new jsPDF();
                          const margin = 15;
                          const pageWidth = pdf.internal.pageSize.getWidth();
                          const usable = pageWidth - margin * 2;
                          const lines = pdf.splitTextToSize(txt, usable);
                          pdf.text(lines, margin, 20);
                          pdf.save(`note-${it.id}.pdf`);
                        }}>PDF</Button>
                        <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>{isFR ? "Voir" : "View"}</Button>
                        <Button size="sm" variant="secondary" onClick={() => { setNotesDraft(it.text); setTopicDraft(it.topic || ""); setEditingId(it.id); }}>{L.edit}</Button>
                        <Button size="sm" variant="destructive" onClick={() => {
                          setItems((prev) => (prev || []).filter((x) => x.id !== it.id));
                          toast({ title: L.deletedTitle, description: L.deletedDesc });
                          if (editingId === it.id) setEditingId(null);
                        }}>{L.delete}</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* View dialog for full note content */}
          <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{viewItem?.topic}</DialogTitle>
              </DialogHeader>
              <div className="text-sm text-gray-600 mb-2">{viewItem ? new Date(viewItem.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined) : ''}</div>
              {/* highlight matches */}
              <div className="whitespace-pre-wrap text-blue-950">
                {(() => {
                  const q = query.trim();
                  const text = viewItem?.text || "";
                  if (!q) return text;
                  const re = new RegExp(`(${q.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")})`, "gi");
                  const parts = text.split(re);
                  return parts.map((part, i) => re.test(part) ? (
                    <mark key={i} className="bg-yellow-200">{part}</mark>
                  ) : (
                    <span key={i}>{part}</span>
                  ));
                })()}
              </div>
            </DialogContent>
          </Dialog>

          <Separator className="my-6" />
          <div className="rounded-md border border-amber-400 bg-amber-100 p-3 text-sm font-semibold text-amber-900">{editingId ? L.editing : L.newItem}</div>

          <div className="space-y-2">
            <Label htmlFor="note-topic">{L.topic}</Label>
            <Input
              id="note-topic"
              value={topicDraft}
              onChange={(e) => setTopicDraft(e.target.value)}
              placeholder={L.topicPlaceholder}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">{L.label}</Label>
            <Textarea
              id="notes"
              value={notesDraft}
              onChange={(e) => {
                const next = e.target.value;
                if (countWords(next) <= limit) setNotesDraft(next);
              }}
              placeholder={L.placeholder}
              className="min-h-[320px]"
            />
            <div className="text-sm text-muted-foreground">{words}/{limit} {L.wordsLabel}</div>
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <Button type="button" variant="secondary" onClick={() => {
                setEditingId(null);
                setNotesDraft("");
                setTopicDraft("");
              }}>{L.cancel}</Button>
            )}
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              type="button"
              onClick={() => {
                const t = (notesDraft || "").trim();
                const topic = (topicDraft || "").trim();
                if (!t) {
                  toast({ title: L.addTitle, description: L.addDesc });
                  return;
                }
                if (editingId) {
                  setItems((prev) => (prev || []).map((x) => x.id === editingId ? { ...x, text: t, topic, createdAt: Date.now() } : x));
                  setEditingId(null);
                  toast({ title: L.updatedTitle, description: L.updatedDesc });
                } else {
                  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                  setItems((prev) => [{ id, text: t, topic, createdAt: Date.now() }, ...(prev || [])]);
                  toast({ title: L.savedTitle, description: L.savedDesc });
                }
                setNotesDraft("");
                setTopicDraft("");
                setNotes("");
              }}
            >
              {editingId ? L.update : L.save}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}