import React, { useMemo, useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Save, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph } from "docx";

const dl = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
const ts = () => new Date().toISOString().replace(/[:T]/g, "-").split(".")[0];

export type GameTypeFr =
  | "Jeu"
  | "Sketch"
  | "Pièce"
  | "Scénario d'entreprise"
  | "Jeu télévisé"
  | "Téléréalité"
  | "Défi rêve éveillé"
  | "Défi créatif"
  | "Vidéo"
  | "Film";

const TYPE_OPTIONS_FR: GameTypeFr[] = [
  "Jeu",
  "Sketch",
  "Pièce",
  "Scénario d'entreprise",
  "Jeu télévisé",
  "Téléréalité",
  "Défi rêve éveillé",
  "Défi créatif",
  "Vidéo",
  "Film",
];

interface GameItemFr {
  id: string;
  name: string;
  type: GameTypeFr;
  description: string;
  date: string; // ISO
}

const STORAGE_KEY_UNIFIED = "wtws-games"; // use unified storage
const LEGACY_FR_KEY = "wtws-games-fr";

export default function GamesAndMoreFr() {
  const [showForm, setShowForm] = useState(true);
  const [name, setName] = useState("");
  const [type, setType] = useState<GameTypeFr>("Jeu");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewItem, setViewItem] = useState<GameItemFr | null>(null);

  const [items, setItems] = useState<GameItemFr[]>(() => {
    try {
      // read unified EN key first
      const raw = localStorage.getItem(STORAGE_KEY_UNIFIED);
      const arr = raw ? JSON.parse(raw) : [];
      const base = Array.isArray(arr) ? arr : [];
      // merge legacy FR key if present
      const frRaw = localStorage.getItem(LEGACY_FR_KEY);
      const frArr = frRaw ? JSON.parse(frRaw) : [];
      const fr = Array.isArray(frArr) ? frArr : [];
      const merged = [...base];
      for (const it of fr as any[]) {
        if (!merged.find((x: any) => x.id === it.id)) merged.push(it);
      }
      if (fr.length) {
        localStorage.setItem(STORAGE_KEY_UNIFIED, JSON.stringify(merged));
        localStorage.removeItem(LEGACY_FR_KEY);
      }
      return merged as any;
    } catch {
      return [] as any;
    }
  });
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_UNIFIED);
      const arr = raw ? JSON.parse(raw) : [];
      const base = Array.isArray(arr) ? arr : [];
      const frRaw = localStorage.getItem(LEGACY_FR_KEY);
      const frArr = frRaw ? JSON.parse(frRaw) : [];
      const fr = Array.isArray(frArr) ? frArr : [];
      const merged = [...base];
      for (const it of fr as any[]) {
        if (!merged.find((x: any) => x.id === it.id)) merged.push(it);
      }
      setItems(merged as any);
      if (fr.length) {
        localStorage.setItem(STORAGE_KEY_UNIFIED, JSON.stringify(merged));
        localStorage.removeItem(LEGACY_FR_KEY);
      }
    } catch {}
  }, [showForm]);

  const wordCount = useMemo(() => description.trim().split(/\s+/).filter(Boolean).length, [description]);

  const saveItem = () => {
    setError("");
    if (!name.trim()) {
      setError("Veuillez entrer un nom.");
      return;
    }
    if (wordCount > 1000) {
      setError("La description dépasse 1000 mots.");
      return;
    }

    if (editingId) {
      const updated: any[] = (items || []).map((x: any) =>
        x.id === editingId
          ? { ...x, name: name.trim(), type, description: description.trim(), date: new Date().toISOString() }
          : x
      );
      setItems(updated as any);
      localStorage.setItem(STORAGE_KEY_UNIFIED, JSON.stringify(updated));
      setEditingId(null);
    } else {
      const next: any = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: name.trim(),
        type,
        description: description.trim(),
        date: new Date().toISOString(),
      };
      const list = [next, ...(items || [])];
      setItems(list as any);
      localStorage.setItem(STORAGE_KEY_UNIFIED, JSON.stringify(list));
    }

    setName("");
    setType("Jeu");
    setDescription("");
  };

  const startEdit = (it: GameItemFr) => {
    setName(it.name);
    setType(it.type);
    setDescription(it.description);
    setEditingId(it.id);
    setShowForm(true);
  };

  const removeItem = (id: string) => {
    try {
      const next = (items || []).filter((i: any) => i.id !== id);
      setItems(next as any);
      localStorage.setItem(STORAGE_KEY_UNIFIED, JSON.stringify(next));
      if (editingId === id) setEditingId(null);
    } catch {}
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Jeux et plus</CardTitle>
          <CardDescription>Créez et enregistrez des jeux ou des activités pour la classe.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setShowForm(true)}
            >
              <Plus className="h-4 w-4 mr-2" /> Ajouter un jeu ou une activité
            </Button>
          </div>

          {showForm && (
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <Label htmlFor="name">Nom du jeu ou de l'activité</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="ex.: Relais de fractions" />
              </div>

              <div className="space-y-1">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as GameTypeFr)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    {TYPE_OPTIONS_FR.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="desc">Description (jusqu'à 1000 mots)</Label>
                <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={8} placeholder="Décrivez l'organisation, les règles, le matériel, la différenciation, etc." />
                <div className="text-xs text-gray-600">{wordCount} / 1000 mots</div>
              </div>

              {error && <div className="text-sm text-red-600">{error}</div>}

              <div className="flex gap-3 justify-end">
                {editingId && (
                  <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setName(""); setType("Jeu"); setDescription(""); }}>Annuler</Button>
                )}
                <Button type="button" onClick={saveItem} className="bg-[#1877F2] hover:bg-blue-700 text-white">
                  <Save className="h-4 w-4 mr-2" /> {editingId ? "Mettre à jour" : "Enregistrer"}
                </Button>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Éléments enregistrés ({items.length})</h3>
            {items.length === 0 ? (
              <p className="text-sm text-gray-500">Aucun élément pour l'instant. Ajoutez votre premier jeu ou activité.</p>
            ) : (
              <ul className="space-y-3">
                {items.map((it) => (
                  <li key={it.id} className="border rounded p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-blue-900">{it.name}</div>
                        <div className="text-xs text-gray-600">{it.type} • {new Date(it.date).toLocaleString('fr-FR')}</div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>Voir</Button>
                        <Button size="sm" variant="secondary" onClick={() => startEdit(it)}>Modifier</Button>
                        <Button size="sm" variant="destructive" onClick={() => removeItem(it.id)}>Supprimer</Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = `${it.name}\nType : ${it.type}\n\n${it.description}`.trim();
                          dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `jeu-${it.id}.txt`);
                        }}>TXT</Button>
                        <Button size="sm" variant="outline" onClick={async () => {
                          const txt = `${it.name}\nType : ${it.type}\n\n${it.description}`.trim();
                          const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                          const blob = await Packer.toBlob(doc);
                          dl(blob, `jeu-${it.id}.docx`);
                        }}>DOCX</Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = `${it.name}\nType : ${it.type}\n\n${it.description}`.trim();
                          const pdf = new jsPDF();
                          const margin = 15;
                          const pageWidth = pdf.internal.pageSize.getWidth();
                          const usable = pageWidth - margin * 2;
                          const lines = pdf.splitTextToSize(txt, usable);
                          pdf.text(lines, margin, 20);
                          pdf.save(`jeu-${it.id}.pdf`);
                        }}>PDF</Button>
                      </div>
                    </div>
                    {it.description && (
                      <p className="text-sm text-gray-700 mt-2 whitespace-pre-wrap">{it.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.name}</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-600 mb-2">{viewItem?.type} • {viewItem ? new Date(viewItem.date).toLocaleString('fr-FR') : ""}</div>
          <div className="whitespace-pre-wrap text-blue-950">{viewItem?.description}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
}