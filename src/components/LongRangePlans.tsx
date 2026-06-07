import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Separator } from "@/components/ui/separator";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph } from "docx";
import { useCourses } from "@/hooks/useLocalStorage";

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

type PlanItem = {
  id: string;
  text: string;
  createdAt: number;
};

export default function LongRangePlans() {
  const [plans, setPlans] = useLocalStorage<string>("long_range_plans", "");
  const [items, setItems] = useLocalStorage<PlanItem[]>("long_range_plans_items", []);
  const [plansDraft, setPlansDraft] = useState<string>(plans || "");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCourseId, setNewCourseId] = useState("");
  const [courses] = useCourses();
  const limit = 2000;
  const words = useMemo(() => countWords(plansDraft || ""), [plansDraft]);
  const { toast } = useToast();

  // i18n (auto based on FR route)
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");
  const L = {
    title: isFR ? "Plans à long terme" : "Long Range Plans",
    description: isFR ? "Ajoutez des plans à long terme jusqu'à 2000 mots." : "Add long range plans up to 2000 words.",
    exportPrefix: isFR ? "Exporter le plan en :" : "Export current plan as:",
    previouslySaved: isFR ? "Enregistrés précédemment" : "Previously saved",
    edit: isFR ? "Modifier" : "Edit",
    delete: isFR ? "Supprimer" : "Delete",
    deletedTitle: isFR ? "Supprimé" : "Deleted",
    deletedDesc: isFR ? "Plan supprimé." : "Plan removed.",
    editing: isFR ? "Modification du plan à long terme" : "Editing long range plan",
    newItem: isFR ? "Nouveau plan à long terme" : "New long range plan",
    label: isFR ? "Vos plans" : "Your Plans",
    placeholder: isFR ? "Tapez ou collez vos plans à long terme ici..." : "Type or paste your long range plans here...",
    wordsLabel: isFR ? "mots" : "words",
    cancel: isFR ? "Annuler" : "Cancel",
    save: isFR ? "Enregistrer" : "Save",
    update: isFR ? "Mettre à jour" : "Update",
    addTitle: isFR ? "Ajouter un plan" : "Add a plan",
    addDesc: isFR ? "Veuillez écrire quelque chose avant d'enregistrer." : "Please write something before saving.",
    updatedTitle: isFR ? "Mis à jour" : "Updated",
    updatedDesc: isFR ? "Plan mis à jour." : "Plan updated.",
    savedTitle: isFR ? "Enregistré" : "Saved",
    savedDesc: isFR ? "Vos plans à long terme ont été enregistrés." : "Your long range plans have been saved.",
  } as const;

  const L2 = {
    addBtn: isFR ? "Ajouter un plan à long terme" : "Add New Long Term Plan",
    dlgTitle: isFR ? "Nouveau plan à long terme" : "New Long Term Plan",
    dlgDesc: isFR ? "Saisissez le titre et, facultativement, le cours associé." : "Enter the title and optionally the course it applies to.",
    titleLabel: isFR ? "Titre du plan *" : "Plan Title *",
    courseLabel: isFR ? "Cours (optionnel)" : "Course (optional)",
    cancel: L.cancel,
    save: L.save,
  } as const;

  const handleQuickAdd = () => {
    const t = newTitle.trim();
    if (!t) {
      toast({ title: L.addTitle, description: L.addDesc });
      return;
    }
    const displayCourseName = (() => {
      if (!newCourseId) return "";
      const c = (courses as any[]).find((cc) => cc.id === newCourseId);
      return c ? (c as any).title : "";
    })();
    const header = `${t}${displayCourseName ? ` \n(${displayCourseName})` : ""}`;
    const prefill = `${header}\n\n`;
    setPlansDraft(prefill + (plansDraft || ""));

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    setItems((prev) => [{ id, text: prefill, createdAt: Date.now() }, ...(prev || [])]);

    setNewTitle("");
    setNewCourseId("");
    setIsAddDialogOpen(false);
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{L.title}</CardTitle>
          <CardDescription>{L.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add new plan button */}
          <div className="flex justify-end">
            <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" /> {L2.addBtn}
            </Button>
          </div>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogContent className="sm:max-w-[520px]">
              <DialogHeader>
                <DialogTitle>{L2.dlgTitle}</DialogTitle>
                <DialogDescription>{L2.dlgDesc}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="newPlanTitle">{L2.titleLabel}</Label>
                  <Input id="newPlanTitle" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder={isFR ? "Ex: Plan annuel de lecture" : "e.g., Year-long Reading Plan"} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPlanCourse">{L2.courseLabel}</Label>
                  <Select value={newCourseId} onValueChange={setNewCourseId}>
                    <SelectTrigger id="newPlanCourse">
                      <SelectValue placeholder={isFR ? "Sélectionner un cours (optionnel)" : "Select a course (optional)"} />
                    </SelectTrigger>
                    <SelectContent>
                      {(courses as any[]).map((c) => (
                        <SelectItem key={(c as any).id} value={(c as any).id}>{(c as any).title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>{L2.cancel}</Button>
                <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={handleQuickAdd}>{L2.save}</Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Export actions */}
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm text-blue-900/80">{L.exportPrefix}</div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => {
                const txt = (plansDraft || "").trim();
                if (!txt) return;
                dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `long-range-plan-${ts()}.txt`);
              }}>TXT</Button>
              <Button variant="outline" onClick={async () => {
                const txt = (plansDraft || "").trim();
                if (!txt) return;
                const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                const blob = await Packer.toBlob(doc);
                dl(blob, `long-range-plan-${ts()}.docx`);
              }}>DOCX</Button>
              <Button variant="outline" onClick={() => {
                const txt = (plansDraft || "").trim();
                if (!txt) return;
                const pdf = new jsPDF();
                const margin = 15;
                const pageWidth = pdf.internal.pageSize.getWidth();
                const usable = pageWidth - margin * 2;
                const lines = pdf.splitTextToSize(txt, usable);
                pdf.text(lines, margin, 20);
                pdf.save(`long-range-plan-${ts()}.pdf`);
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
                        <div className="text-sm whitespace-pre-wrap text-blue-900/90">{it.text}</div>
                        <div className="text-xs text-blue-900/70 mt-2">
                          {new Date(it.createdAt).toLocaleString(isFR ? 'fr-FR' : undefined)}
                        </div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `long-range-plan-${it.id}.txt`);
                        }}>TXT</Button>
                        <Button size="sm" variant="outline" onClick={async () => {
                          const txt = (it.text || "").trim();
                          if (!txt) return;
                          const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                          const blob = await Packer.toBlob(doc);
                          dl(blob, `long-range-plan-${it.id}.docx`);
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
                          pdf.save(`long-range-plan-${it.id}.pdf`);
                        }}>PDF</Button>
                        <Button size="sm" variant="secondary" onClick={() => {
                          setPlansDraft(it.text);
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
          <div className="rounded-md border border-amber-400 bg-amber-100 p-3 text-sm font-semibold text-amber-900">{editingId ? L.editing : L.newItem}</div>

          <div className="space-y-2">
            <Label htmlFor="plans">{L.label}</Label>
            <Textarea
              id="plans"
              value={plansDraft}
              onChange={(e) => {
                const next = e.target.value;
                if (countWords(next) <= limit) setPlansDraft(next);
              }}
              placeholder={L.placeholder}
              className="min-h-[360px]"
            />
            <div className="text-sm text-muted-foreground">{words}/{limit} {L.wordsLabel}</div>
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <Button type="button" variant="secondary" onClick={() => {
                setEditingId(null);
                setPlansDraft("");
              }}>{L.cancel}</Button>
            )}
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              type="button"
              onClick={() => {
                const t = (plansDraft || "").trim();
                if (!t) {
                  toast({ title: L.addTitle, description: L.addDesc });
                  return;
                }
                if (editingId) {
                  setItems((prev) => (prev || []).map((x) => x.id === editingId ? { ...x, text: t, createdAt: Date.now() } : x));
                  setEditingId(null);
                  toast({ title: L.updatedTitle, description: L.updatedDesc });
                } else {
                  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
                  setItems((prev) => [{ id, text: t, createdAt: Date.now() }, ...(prev || [])]);
                  toast({ title: L.savedTitle, description: L.savedDesc });
                }
                setPlansDraft("");
                setPlans("");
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