import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search as SearchIcon } from "lucide-react";

interface SearchResultItem {
  id: string;
  collection: string;
  field: string;
  value: string;
  title?: string;
  snippet?: string;
  date?: string; // ISO string if available
}

// Ajouter: options de type au-dessus de FIELD_OPTIONS pour éviter l'erreur d'initialisation
const TYPE_CHOICES_FR = [
  { value: "Game", label: "Jeu" },
  { value: "Skit", label: "Sketch" },
  { value: "Business Scenario", label: "Scénario d'affaires" },
  { value: "Game Show", label: "Jeu télévisé" },
  { value: "Reality Show", label: "Émission de téléréalité" },
  { value: "Day Dream Challenge", label: "Défi rêverie" },
  { value: "Creative Challenge", label: "Défi créatif" },
  { value: "Video", label: "Vidéo" },
  { value: "Film", label: "Film" },
  { value: "Science Challenge", label: "Défi scientifique" },
  { value: "Technology Challenge", label: "Défi technologique" },
] as const;

const FIELD_OPTIONS = [
  { value: "project", label: "Projet" },
  { value: "topic", label: "Thème" },
  { value: "subject", label: "Sujet" },
  { value: "generalSubject", label: "Sujet général" },
  // Sélections rapides pour les catégories de Type (au-dessus de Type)
  ...TYPE_CHOICES_FR.map((t) => ({ value: `type:${t.value}`, label: t.label })),
  // Mettre Type en dernier
  { value: "type", label: "Type" },
] as const;

const PRETTY_COLLECTION: Record<string, string> = {
  "wtws-school-projects": "Projets d'école",
  "wtws-class-projects": "Projets de classe",
  "wtws-school-projects-fr": "Projets d'école",
  "wtws-class-projects-fr": "Projets de classe",
  "wtws-lesson-plans": "Plans de leçon",
  "wtws-courses": "Cours",
  "wtws-students": "Élèves",
  "wtws-schools": "Écoles",
  "wtws-assignments": "Devoirs",
  "wtws-grades": "Notes",
  "wtws-communications": "Communications",
  "wtws-motivational-content": "Contenu motivationnel",
  "wtws-conversation-notes": "Notes de conversation",
  "wtws-observation-notes": "Notes d'observation",
  "wtws-production-notes": "Notes de production",
  "wtws-development-notes": "Notes de développement",
  "wtws-grade-notes": "Notes de réussite",
  "wtws-assignment-notes": "Notes de devoir",
  "wtws-class-dynamics": "Dynamique de classe",
};

const prettyCollection = (key: string) => PRETTY_COLLECTION[key] ?? key;

export default function SearchFr() {
  const [query, setQuery] = useState("");
  const [field, setField] = useState<(typeof FIELD_OPTIONS)[number]["value"]>("topic");
  // Add: selected type option when field === 'type'
  const [typeChoice, setTypeChoice] = useState<string>("");

  const parseInputToFieldAndTerm = (input: string) => {
    let f = field;
    let t = input;
    const patterns: { re: RegExp; f: typeof field }[] = [
      { re: /\bprojet\b/i, f: "project" },
      { re: /\bsujet\s*g[ée]n[ée]ral\b/i, f: "generalSubject" },
      { re: /\bsujet\b/i, f: "subject" },
      { re: /\bth[èe]me\b/i, f: "topic" },
      { re: /\btype\b/i, f: "type" },
    ];
    for (const p of patterns) {
      if (p.re.test(t)) {
        f = p.f as any;
        t = t.replace(p.re, "").trim();
        break;
      }
    }
    return { f, t };
  };

  const handleSearch = () => {
    const { f, t } = parseInputToFieldAndTerm(query);
    setField(f);
    setQuery(t);
  };

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const out: SearchResultItem[] = [];

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;

      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const arr = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.value)
          ? parsed.value
          : null;
        if (!Array.isArray(arr)) continue;

        arr.forEach((item: any, idx: number) => {
          if (!item || typeof item !== "object") return;
          const candidates: Record<string, string | undefined> = {
            project: item.title || item.name || item.heading || item.project || item.nom,
            topic: item.topic ?? item.Topic ?? item.thema,
            subject: item.subject ?? item.Subject ?? item.sujet,
            generalSubject:
              item.generalSubject ?? item.GeneralSubject ?? item["general-subject"] ?? item.sujetGeneral,
            type: item.type ?? item.Type ?? item.catégorie ?? item.categorie,
          };

          const effectiveField = (typeof field === 'string' && field.startsWith('type:')) ? 'type' : (field as string);
          const value = String(candidates[effectiveField] ?? "");
          if (value && value.toLowerCase().includes(q)) {
            const title = item.title || item.name || item.heading || value;
            const snippetSource = item.description || item.content || item.notes || value;
            const rawDate = item.date || item.endedAt || item.endDate || item.createdAt || item.updatedAt;
            const date = rawDate ? new Date(rawDate).toISOString() : undefined;
            out.push({
              id: String(item.id ?? `${key}-${idx}`),
              collection: key,
              field: field as string,
              value: value,
              title,
              snippet: typeof snippetSource === "string" ? snippetSource.slice(0, 160) : undefined,
              date,
            });
          }
        });
      } catch {
        // ignore parsing errors
      }
    }

    return out.sort((a, b) => (a.collection + a.title).localeCompare(b.collection + (b.title || "")));
  }, [query, field]);

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Recherche</CardTitle>
          <CardDescription>Recherchez par Projet, Thème, Sujet, Sujet général, ou Type.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_200px_auto] gap-3 items-end">
            <div className="space-y-1">
              <Label htmlFor="search-query">Terme de recherche</Label>
              <Input
                id="search-query"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleSearch();
                  }
                }}
                placeholder="ex.: Fractions ou 'Fractions sujet général'"
              />
            </div>
            <div className="space-y-1">
              <Label>Champ</Label>
              <Select value={field} onValueChange={(v) => {
                setField(v as any);
                if (typeof v === 'string' && v.startsWith('type:')) {
                  const selected = v.split(':')[1];
                  setTypeChoice(selected);
                  setQuery(selected);
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner le champ" />
                </SelectTrigger>
                <SelectContent>
                  {FIELD_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {/* Add: show type options when Field = Type */}
              {field === "type" && (
                <div className="space-y-1 mt-2">
                  <Label>Options de type</Label>
                  <Select
                    value={typeChoice}
                    onValueChange={(v) => {
                      setTypeChoice(v);
                      setQuery(v);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner le type" />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPE_CHOICES_FR.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <div className="pt-5 md:pt-0">
              <Button type="button" className="bg-[#42B72A] hover:bg-[#36A420] text-white w-full md:w-auto" onClick={handleSearch}>
                <SearchIcon className="h-4 w-4 mr-2" /> Rechercher
              </Button>
            </div>
          </div>

          <div className="mt-2">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Résultats ({results.length})</h3>
            {results.length === 0 ? (
              query.trim() ? (
                <p className="text-sm text-gray-500">
                  Aucun résultat pour "{query}" dans {FIELD_OPTIONS.find((f) => f.value === field)?.label}.
                </p>
              ) : (
                <p className="text-sm text-gray-500">Tapez pour rechercher dans vos données sauvegardées.</p>
              )
            ) : (
              <ul className="space-y-3">
                {results.map((r) => (
                  <li key={`${r.collection}-${r.id}`} className="border rounded p-3">
                    <div className="mb-2">
                      <div className="text-base md:text-lg font-bold text-blue-900 leading-tight">Où le trouver</div>
                      <div className="text-lg md:text-xl font-semibold text-blue-900 flex items-center gap-2">
                        {prettyCollection(r.collection)}
                        {r.date && (
                          <span className="text-sm md:text-base text-gray-600 font-normal">• {new Date(r.date).toLocaleDateString('fr-FR')}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 text-sm">
                      <div className="font-medium text-blue-900/90 truncate">{r.title}</div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      <span className="font-semibold">{FIELD_OPTIONS.find((f) => f.value === r.field)?.label}:</span>{" "}
                      {r.value}
                    </div>
                    {r.snippet && (
                      <p className="text-xs text-gray-500 mt-1">{r.snippet}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}