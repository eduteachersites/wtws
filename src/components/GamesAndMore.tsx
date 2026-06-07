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

// helpers copied to match exports used elsewhere
const dl = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
const ts = () => new Date().toISOString().replace(/[:T]/g, "-").split(".")[0];

export type GameType =
  | "Game"
  | "Skit"
  | "Play"
  | "Business Scenario"
  | "Game Show"
  | "Reality Show"
  | "Day Dream Challenge"
  | "Creative Challenge"
  | "Video"
  | "Film";

const TYPE_OPTIONS: GameType[] = [
  "Game",
  "Skit",
  "Play",
  "Business Scenario",
  "Game Show",
  "Reality Show",
  "Day Dream Challenge",
  "Creative Challenge",
  "Video",
  "Film",
];

interface GameItem {
  id: string;
  name: string;
  type: GameType;
  description: string;
  date: string; // ISO
}

const STORAGE_KEY = "wtws-games";
const LEGACY_FR_KEY = "wtws-games-fr";

export default function GamesAndMore() {
  const [showForm, setShowForm] = useState(true);
  const [name, setName] = useState("");
  const [type, setType] = useState<GameType>("Game");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewItem, setViewItem] = useState<GameItem | null>(null);

  // items stored and kept in state; persist to localStorage on change
  const [items, setItems] = useState<GameItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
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
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        localStorage.removeItem(LEGACY_FR_KEY);
      }
      return merged;
    } catch {
      return [];
    }
  });
  useEffect(() => {
    // ensure any external changes reflected and migrate FR -> EN key
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      const base = Array.isArray(arr) ? arr : [];
      const frRaw = localStorage.getItem(LEGACY_FR_KEY);
      const frArr = frRaw ? JSON.parse(frRaw) : [];
      const fr = Array.isArray(frArr) ? frArr : [];
      const merged = [...base];
      for (const it of fr as any[]) {
        if (!merged.find((x: any) => x.id === it.id)) merged.push(it);
      }
      setItems(merged);
      if (fr.length) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        localStorage.removeItem(LEGACY_FR_KEY);
      }
    } catch {}
  }, [showForm]);

  const wordCount = useMemo(() => description.trim().split(/\s+/).filter(Boolean).length, [description]);

  const saveItem = () => {
    setError("");
    if (!name.trim()) {
      setError("Please enter a name.");
      return;
    }
    if (wordCount > 1000) {
      setError("Description exceeds 1000 words.");
      return;
    }

    if (editingId) {
      const updated: GameItem[] = (items || []).map((x) =>
        x.id === editingId
          ? { ...x, name: name.trim(), type, description: description.trim(), date: new Date().toISOString() }
          : x
      );
      setItems(updated);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setEditingId(null);
    } else {
      const next: GameItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: name.trim(),
        type,
        description: description.trim(),
        date: new Date().toISOString(),
      };
      const list = [next, ...(items || [])];
      setItems(list);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
    // reset
    setName("");
    setType("Game");
    setDescription("");
  };

  const startEdit = (it: GameItem) => {
    setName(it.name);
    setType(it.type);
    setDescription(it.description);
    setEditingId(it.id);
    setShowForm(true);
  };

  const removeItem = (id: string) => {
    try {
      const next = (items || []).filter((i) => i.id !== id);
      setItems(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if (editingId === id) setEditingId(null);
    } catch {}
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Games And More</CardTitle>
          <CardDescription>Create and save games or activities for class use.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setShowForm(true)}
            >
              <Plus className="h-4 w-4 mr-2" /> Add Game or Activity
            </Button>
          </div>

          {showForm && (
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1">
                <Label htmlFor="name">Game or Activity Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Fraction Relay" />
              </div>

              <div className="space-y-1">
                <Label>Type</Label>
                <Select value={type} onValueChange={(v) => setType(v as GameType)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {TYPE_OPTIONS.map((opt) => (
                      <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="desc">Description (up to 1000 words)</Label>
                <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={8} placeholder="Describe setup, rules, materials, differentiation, etc." />
                <div className="text-xs text-gray-600">{wordCount} / 1000 words</div>
              </div>

              {error && <div className="text-sm text-red-600">{error}</div>}

              <div className="flex gap-3 justify-end">
                {editingId && (
                  <Button type="button" variant="secondary" onClick={() => { setEditingId(null); setName(""); setType("Game"); setDescription(""); }}>Cancel</Button>
                )}
                <Button type="button" onClick={saveItem} className="bg-[#1877F2] hover:bg-blue-700 text-white">
                  <Save className="h-4 w-4 mr-2" /> {editingId ? "Update" : "Save"}
                </Button>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Saved Items ({items.length})</h3>
            {items.length === 0 ? (
              <p className="text-sm text-gray-500">No items yet. Add your first game or activity.</p>
            ) : (
              <ul className="space-y-3">
                {items.map((it) => (
                  <li key={it.id} className="border rounded p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-blue-900">{it.name}</div>
                        <div className="text-xs text-gray-600">{it.type} • {new Date(it.date).toLocaleString()}</div>
                      </div>
                      <div className="shrink-0 flex flex-wrap items-center justify-end gap-2">
                        <Button size="sm" variant="outline" onClick={() => setViewItem(it)}>View</Button>
                        <Button size="sm" variant="secondary" onClick={() => startEdit(it)}>Edit</Button>
                        <Button size="sm" variant="destructive" onClick={() => removeItem(it.id)}>Delete</Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = `${it.name}\nType: ${it.type}\n\n${it.description}`.trim();
                          dl(new Blob([txt], { type: "text/plain;charset=utf-8" }), `game-${it.id}.txt`);
                        }}>TXT</Button>
                        <Button size="sm" variant="outline" onClick={async () => {
                          const txt = `${it.name}\nType: ${it.type}\n\n${it.description}`.trim();
                          const doc = new Document({ sections: [{ properties: {}, children: txt.split("\n").map((line) => new Paragraph(line)) }] });
                          const blob = await Packer.toBlob(doc);
                          dl(blob, `game-${it.id}.docx`);
                        }}>DOCX</Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const txt = `${it.name}\nType: ${it.type}\n\n${it.description}`.trim();
                          const pdf = new jsPDF();
                          const margin = 15;
                          const pageWidth = pdf.internal.pageSize.getWidth();
                          const usable = pageWidth - margin * 2;
                          const lines = pdf.splitTextToSize(txt, usable);
                          pdf.text(lines, margin, 20);
                          pdf.save(`game-${it.id}.pdf`);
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

      {/* View dialog */}
      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.name}</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-600 mb-2">{viewItem?.type} • {viewItem ? new Date(viewItem.date).toLocaleString() : ""}</div>
          <div className="whitespace-pre-wrap text-blue-950">{viewItem?.description}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
}