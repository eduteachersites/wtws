import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

function countWords(text: string) {
  return text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
}

type QAItem = {
  id: string;
  topic?: string;
  question: string;
  answer: string;
  createdAt: number;
};

export default function Questions() {
  const [question, setQuestion] = useLocalStorage<string>("questions_question", "");
  const [answer, setAnswer] = useLocalStorage<string>("questions_answer", "");
  const [items, setItems] = useLocalStorage<QAItem[]>("questions_items", []);
  const [questionDraft, setQuestionDraft] = useState<string>(question || "");
  const [answerDraft, setAnswerDraft] = useState<string>(answer || "");
  const [topicDraft, setTopicDraft] = useState<string>("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const { toast } = useToast();
  const [viewItem, setViewItem] = useState<QAItem | null>(null);

  // i18n (auto based on FR route)
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    title: isFR ? "Questions" : "Questions",
    description: isFR ? "Questions à ne pas oublier de poser." : "Questions I have to remember to ask.",
    previouslySaved: isFR ? "Enregistrés précédemment" : "Previously saved",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    deletedTitle: isFR ? "Supprimé" : "Deleted",
    deletedDesc: isFR ? "Élément supprimé." : "Item removed.",
    editing: isFR ? "Modification de la question" : "Editing question",
    newItem: isFR ? "Nouvelle question" : "New question",
    topic: isFR ? "Sujet" : "Topic",
    topicPlaceholder: isFR ? "Quel est le sujet de cette question ?" : "What is this question about?",
    qLabel: isFR ? "Votre question (max 100 mots)" : "Your Question (max 100 words)",
    qPlaceholder: isFR ? "Tapez votre question ici..." : "Type your question here...",
    aLabel: isFR ? "Réponse" : "Answer",
    aPlaceholder: isFR ? "Écrivez la réponse ici..." : "Write the answer here...",
    wordsLabel: isFR ? "mots" : "words",
    cancel: isFR ? "Annuler" : "Cancel",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    addTitle: isFR ? "Ajouter une question" : "Add a question",
    addDesc: isFR ? "Veuillez écrire une question avant d'enregistrer." : "Please write a question before saving.",
    updatedTitle: isFR ? "Mis à jour" : "Updated",
    updatedDesc: isFR ? "Votre question a été mise à jour." : "Your question was updated.",
    savedTitle: isFR ? "Enregistré" : "Saved",
    savedDesc: isFR ? "Votre question et réponse ont été enregistrées." : "Your question and answer have been saved.",
  } as const;

  const questionWords = useMemo(() => countWords(questionDraft || ""), [questionDraft]);
  const limit = 100;

  const handleQuestionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value;
    if (countWords(next) <= limit) {
      setQuestionDraft(next);
    }
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{L.title}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
                        <div className="font-semibold text-blue-950">{it.question}</div>
                        {it.answer && (
                          <div className="text-sm text-blue-900/80 mt-1 line-clamp-2">
                            {it.answer}
                          </div>
                        )}
                        <div className="text-xs text-blue-900/70 mt-2">
                          {new Date(it.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined)}
                        </div>
                      </div>
                      <div className="shrink-0 flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>{isFR ? 'Voir' : 'View'}</Button>
                        <Button size="sm" variant="secondary" onClick={() => {
                          setQuestionDraft(it.question);
                          setAnswerDraft(it.answer || "");
                          setTopicDraft(it.topic || "");
                          setEditingId(it.id);
                        }}>{L.edit}</Button>
                        <Button size="sm" variant="destructive" onClick={() => {
                          setItems((prev) => (prev || []).filter((x) => x.id !== it.id));
                          toast({ title: L.deletedTitle, description: L.deletedDesc });
                          if (editingId === it.id) {
                            setEditingId(null);
                          }
                        }}>{L.delete}</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator className="my-6" />

          <div className="rounded-md border border-amber-400 bg-amber-100 p-3 text-sm font-semibold text-amber-900">{editingId ? L.editing : L.newItem}</div>

          <div className="space-y-2">
            <Label htmlFor="qa-topic">{L.topic}</Label>
            <Input
              id="qa-topic"
              value={topicDraft}
              onChange={(e) => setTopicDraft(e.target.value)}
              placeholder={L.topicPlaceholder}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="question">{L.qLabel}</Label>
            <Textarea
              id="question"
              value={questionDraft}
              onChange={handleQuestionChange}
              placeholder={L.qPlaceholder}
              className="min-h-[140px]"
            />
            <div className="text-sm text-muted-foreground">{questionWords}/{limit} {L.wordsLabel}</div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="answer">{L.aLabel}</Label>
            <Textarea
              id="answer"
              value={answerDraft}
              onChange={(e) => setAnswerDraft(e.target.value)}
              placeholder={L.aPlaceholder}
              className="min-h-[160px]"
            />
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <Button type="button" variant="secondary" onClick={() => {
                setEditingId(null);
                setQuestionDraft("");
                setAnswerDraft("");
                setTopicDraft("");
              }}>{L.cancel}</Button>
            )}
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              type="button"
              onClick={() => {
                const q = (questionDraft || "").trim();
                const a = (answerDraft || "").trim();
                const t = (topicDraft || "").trim();
                if (!q) {
                  toast({ title: L.addTitle, description: L.addDesc });
                  return;
                }
                if (editingId) {
                  setItems((prev) => (prev || []).map((x) => x.id === editingId ? { ...x, topic: t, question: q, answer: a, createdAt: Date.now() } : x));
                  setEditingId(null);
                  toast({ title: L.updatedTitle, description: L.updatedDesc });
                } else {
                  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                  setItems((prev) => [{ id, topic: t, question: q, answer: a, createdAt: Date.now() }, ...(prev || [])]);
                  toast({ title: L.savedTitle, description: L.savedDesc });
                }
                // clear drafts and legacy single-entry storage so the form "disappears"
                setQuestionDraft("");
                setAnswerDraft("");
                setTopicDraft("");
                setQuestion("");
                setAnswer("");
              }}
            >
              {editingId ? L.update : L.save}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* View dialog for full answer with paragraphs */}
      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.topic || L.title}</DialogTitle>
          </DialogHeader>
          <div className="font-semibold text-blue-950 mb-2">{viewItem?.question}</div>
          <div className="whitespace-pre-wrap text-sm text-blue-900/90">{viewItem?.answer}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
}