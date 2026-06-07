import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph } from "docx";

function countWords(text: string) {
  return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
}

// simple helpers for exporting current draft
const dl = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
const ts = () => new Date().toISOString().replace(/[:T]/g, "-").split(".")[0];

interface ChallengesProps {
  title?: string;
}

type ChallengeItem = {
  id: string;
  text: string;
  topic?: string;
  createdAt: number;
};

export default function Challenges({ title = "Challenges" }: ChallengesProps) {
  const [text, setText] = useLocalStorage<string>("wtws-challenges", "");
  const [items, setItems] = useLocalStorage<ChallengeItem[]>("wtws-challenges-items", []);
  const [draft, setDraft] = useState<string>(text || "");
  const [topicDraft, setTopicDraft] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const limit = 2000;
  const words = useMemo(() => countWords(draft || ""), [draft]);
  const { toast } = useToast();

  // i18n (auto based on FR path)
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    description: isFR
      ? "Ajoutez ou collez vos défis, plans ou idées. Défis d'enseignement, d'élève ou de classe auxquels je fais face."
      : "Teaching, student or class challenges I'm dealing with.",
    exportPrefix: isFR ? `Exporter ${title.toLowerCase()} en :` : `Export current ${title.toLowerCase()} as:`,
    previouslySaved: isFR ? "Enregistrés précédemment" : "Previously saved",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    deletedTitle: isFR ? "Supprimé" : "Deleted",
    deletedDesc: isFR ? `${title} supprimé.` : `${title} removed.`,
    editing: isFR ? `Modification ${title.toLowerCase()}` : `Editing ${title.toLowerCase()}`,
    newEntry: isFR ? "Nouvelle entrée" : "New entry",
    placeholder: isFR ? "Tapez ou collez ici..." : "Type or paste here...",
    wordsLabel: isFR ? "mots" : "words",
    cancel: isFR ? "Annuler" : "Cancel",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    addContentTitle: isFR ? "Ajouter du contenu" : "Add content",
    addContentDesc: isFR ? "Veuillez écrire quelque chose avant d'enregistrer." : "Please write something before saving.",
    updatedTitle: isFR ? "Mis à jour" : "Updated",
    updatedDesc: isFR ? `${title} mis à jour.` : `${title} updated.`,
    savedTitle: isFR ? "Enregistré" : "Saved",
    savedDesc: isFR ? `${title} enregistré avec succès.` : `${title} saved successfully.`,
    topic: isFR ? "Sujet" : "Topic",
    topicPlaceholder: isFR ? "Quel est le sujet de ce défi?" : "What is this challenge about?",
  } as const;

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Export actions for current draft */}
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm text-blue-900/80">{L.exportPrefix}</div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => {
                const txt = (draft || "").trim();
                if (!txt) return;
                dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `${title.toLowerCase().replace(/\s+/g, "-")}-${ts()}.txt`);
              }}>TXT</Button>
              <Button variant="outline" onClick={async () => {
                const txt = (draft || "").trim();
                if (!txt) return;
                const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                const blob = await Packer.toBlob(doc);
                dl(blob, `${title.toLowerCase().replace(/\s+/g, "-")}-${ts()}.docx`);
              }}>DOCX</Button>
              <Button variant="outline" onClick={() => {
                const txt = (draft || "").trim();
                if (!txt) return;
                const pdf = new jsPDF();
                const margin = 15;
                const pageWidth = pdf.internal.pageSize.getWidth();
                const usable = pageWidth - margin * 2;
                const lines = pdf.splitTextToSize(txt, usable);
                pdf.text(lines, margin, 20);
                pdf.save(`${title.toLowerCase().replace(/\s+/g, "-")}-${ts()}.pdf`);
              }}>PDF</Button>
            </div>
          </div>

          {items && items.length > 0 && (
            <div className="space-y-3 rounded-md border border-blue-400 bg-blue-100 p-4">
              <div className="text-sm font-semibold text-blue-950">{L.previouslySaved}</div>
              <div className="space-y-3">
                {items.map((it) => (
                  <div key={it.id} className="p-3 rounded border border-blue-200 bg-white shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        {it.topic && (
                          <div className="text-sm font-semibold text-blue-950 mb-1">{it.topic}</div>
                        )}
                        <div className="text-sm whitespace-pre-wrap text-blue-900/90">{it.text}</div>
                        <div className="text-xs text-blue-900/70 mt-2">
                          {new Date(it.createdAt).toLocaleString(isFR ? "fr-FR" : undefined)}
                        </div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `${title.toLowerCase().replace(/\s+/g, "-")}-${it.id}.txt`);
                        }}>TXT</Button>
                        <Button size="sm" variant="outline" onClick={async () => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                          const blob = await Packer.toBlob(doc);
                          dl(blob, `${title.toLowerCase().replace(/\s+/g, "-")}-${it.id}.docx`);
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
                          pdf.save(`${title.toLowerCase().replace(/\s+/g, "-")}-${it.id}.pdf`);
                        }}>PDF</Button>
                        <Button size="sm" variant="secondary" onClick={() => {
                          setDraft(it.text);
                          setTopicDraft(it.topic || "");
                          setEditingId(it.id);
                        }}>{L.edit}</Button>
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

          <Separator className="my-6" />
          <div className="rounded-md border border-amber-400 bg-amber-100 p-3 text-sm font-semibold text-amber-900">{editingId ? L.editing : L.newEntry}</div>

          <div className="space-y-2">
            <Label htmlFor="challenge-topic">{L.topic}</Label>
            <Input
              id="challenge-topic"
              value={topicDraft}
              onChange={(e) => setTopicDraft(e.target.value)}
              placeholder={L.topicPlaceholder}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="challenges">{title}</Label>
            <Textarea
              id="challenges"
              value={draft}
              onChange={(e) => {
                const next = e.target.value;
                if (countWords(next) <= limit) setDraft(next);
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
                setDraft("");
                setTopicDraft("");
              }}>{L.cancel}</Button>
            )}
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              type="button"
              onClick={() => {
                const t = (draft || "").trim();
                if (!t) {
                  toast({ title: L.addContentTitle, description: L.addContentDesc });
                  return;
                }
                if (editingId) {
                  setItems((prev) => (prev || []).map((x) => x.id === editingId ? { ...x, text: t, topic: topicDraft, createdAt: Date.now() } : x));
                  setEditingId(null);
                  toast({ title: L.updatedTitle, description: L.updatedDesc });
                } else {
                  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                  setItems((prev) => [{ id, text: t, topic: topicDraft, createdAt: Date.now() }, ...(prev || [])]);
                  toast({ title: L.savedTitle, description: L.savedDesc });
                }
                setText("");
                setDraft("");
                setTopicDraft("");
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