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

// Add: type choices moved above FIELD_OPTIONS to avoid init error
const TYPE_CHOICES = [
  "Game",
  "Skit",
  "Business Scenario",
  "Game Show",
  "Reality Show",
  "Day Dream Challenge",
  "Creative Challenge",
  "Video",
  "Film",
  "Science Challenge",
  "Technology Challenge",
] as const;

const FIELD_OPTIONS = [
  { value: "project", label: "Project" },
  { value: "topic", label: "Topic" },
  { value: "subject", label: "Subject" },
  { value: "generalSubject", label: "General subject" },
  // Quick selects for Type categories (above Type)
  ...TYPE_CHOICES.map((t) => ({ value: `type:${t}`, label: t })),
  // Make Type last
  { value: "type", label: "Type" },
] as const;

const PRETTY_COLLECTION: Record<string, string> = {
  "wtws-school-projects": "School Projects",
  "wtws-class-projects": "Class Projects",
  "wtws-school-projects-fr": "School Projects",
  "wtws-class-projects-fr": "Class Projects",
  "wtws-lesson-plans": "Lesson Plans",
  "wtws-courses": "Courses",
  "wtws-students": "Students",
  "wtws-schools": "Schools",
  "wtws-assignments": "Assignments",
  "wtws-grades": "Grades",
  "wtws-communications": "Communications",
  "wtws-motivational-content": "Motivational Content",
  "wtws-conversation-notes": "Conversation Notes",
  "wtws-observation-notes": "Observation Notes",
  "wtws-production-notes": "Production Notes",
  "wtws-development-notes": "Development Notes",
  "wtws-grade-notes": "Grade Notes",
  "wtws-assignment-notes": "Assignment Notes",
  "wtws-class-dynamics": "Class Dynamics",
};

const prettyCollection = (key: string) => PRETTY_COLLECTION[key] ?? key;

export default function Search() {
  const [query, setQuery] = useState("");
  const [field, setField] = useState<(typeof FIELD_OPTIONS)[number]["value"]>("topic");
  // Add: selected type option when field === 'type'
  const [typeChoice, setTypeChoice] = useState<string>("");

  const parseInputToFieldAndTerm = (input: string) => {
    let f = field;
    let t = input;
    const patterns: { re: RegExp; f: typeof field }[] = [
      { re: /\bproject\b/i, f: "project" },
      { re: /\bgeneral\s*subject\b/i, f: "generalSubject" },
      { re: /\bsubject\b/i, f: "subject" },
      { re: /\btopic\b/i, f: "topic" },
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

    // Iterate through all localStorage collections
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
          // normalize possible field names
          const candidates: Record<string, string | undefined> = {
            project: item.title || item.name || item.heading || item.project,
            topic: item.topic ?? item.Topic ?? item.thema, // generic fallbacks
            subject: item.subject ?? item.Subject ?? item.sujet,
            generalSubject:
              item.generalSubject ?? item.GeneralSubject ?? item["general-subject"] ?? item.sujetGeneral,
            type: item.type ?? item.Type ?? item.category,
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

    // Sort results by collection then title for stability
    return out.sort((a, b) => (a.collection + a.title).localeCompare(b.collection + (b.title || "")));
  }, [query, field]);

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-[#1877F2]">Search</CardTitle>
          <CardDescription>Find notes and items by Project, Topic, Subject, General subject, or Type.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_200px_auto] gap-3 items-end">
            <div className="space-y-1">
              <Label htmlFor="search-query">Search term</Label>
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
                placeholder="e.g., Fractions or 'Fractions general subject'"
              />
            </div>
            <div className="space-y-1">
              <Label>Field</Label>
              <Select value={field} onValueChange={(v) => {
                setField(v as any);
                if (typeof v === 'string' && v.startsWith('type:')) {
                  const selected = v.split(':')[1];
                  setTypeChoice(selected);
                  setQuery(selected);
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select field" />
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
                  <Label>Type options</Label>
                  <Select
                    value={typeChoice}
                    onValueChange={(v) => {
                      setTypeChoice(v);
                      setQuery(v);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {TYPE_CHOICES.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
            <div className="pt-5 md:pt-0">
              <Button type="button" className="bg-[#42B72A] hover:bg-[#36A420] text-white w-full md:w-auto" onClick={handleSearch}>
                <SearchIcon className="h-4 w-4 mr-2" /> Search
              </Button>
            </div>
          </div>

          <div className="mt-2">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Results ({results.length})</h3>
            {results.length === 0 ? (
              query.trim() ? (
                <p className="text-sm text-gray-500">
                  No results for "{query}" in {FIELD_OPTIONS.find((f) => f.value === field)?.label}.
                </p>
              ) : (
                <p className="text-sm text-gray-500">Type to search your saved data.</p>
              )
            ) : (
              <ul className="space-y-3">
                {results.map((r) => (
                  <li key={`${r.collection}-${r.id}`} className="border rounded p-3">
                    <div className="mb-2">
                      <div className="text-base md:text-lg font-bold text-blue-900 leading-tight">Where to find it</div>
                      <div className="text-lg md:text-xl font-semibold text-blue-900 flex items-center gap-2">
                        {prettyCollection(r.collection)}
                        {r.date && (
                          <span className="text-sm md:text-base text-gray-600 font-normal">• {new Date(r.date).toLocaleDateString()}</span>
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