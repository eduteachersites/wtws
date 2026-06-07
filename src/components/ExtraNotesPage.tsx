import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { PlusCircle, Trash2, Edit, Pencil } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export interface ExtraNoteItem {
  id: string;
  startDate: string;
  topic: string;
  description: string;
  createdAt: number;
}

interface ExtraNotesPageProps {
  title?: string;
  byline?: string;
  storageKey?: string; // unique per page, e.g. wtws-extra-clubs
}

const wordCount = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);

export default function ExtraNotesPage({
  title = "Extra Page",
  byline = "Quick notes and tracking.",
  storageKey = "wtws-extra-generic",
}: ExtraNotesPageProps) {
  const isFR = typeof window !== "undefined" && (window.location.pathname.startsWith("/fr") || window.location.hash.includes("#/fr/"));

  // Normalize key so EN/FR share the same storage (sync across languages)
  const baseKey = (storageKey || "wtws-extra").replace(/-fr$/, "");
  // Versioned prefix to ensure strict separation per category (avoids cross-mixing)
  const storagePrefix = `${baseKey}:v2`;

  // Entity (e.g., Club, Team, Committee, etc.) list & selection
  interface ExtraEntity { id: string; name: string; createdAt: number }
  const [entities, setEntities] = useLocalStorage<ExtraEntity[]>(`${storagePrefix}:entities`, []);
  const [selectedId, setSelectedId] = useLocalStorage<string | null>(`${storagePrefix}:selected`, null);
  const current = useMemo(() => (entities || []).find((e) => e.id === selectedId) || null, [entities, selectedId]);
  const [nameDraft, setNameDraft] = useState("");

  type ExtraTaskStatus = "todo" | "inprogress" | "done";
  interface ExtraTask {
    id: string;
    title: string;
    status: ExtraTaskStatus;
    createdAt: number;
    deadline?: string;
  }

  // Determine category for dynamic labels (e.g., clubs, teams, committees, etc.)
  const categoryKey = useMemo(() => {
    const k = baseKey;
    if (k.includes("committees")) return "committees" as const;
    if (k.includes("volunteering")) return "volunteering" as const;
    if (k.includes("mente")) return "mentees" as const; // mentee
    if (k.includes("mentor")) return "mentors" as const;
    if (k.includes("teams")) return "teams" as const;
    if (k.includes("clubs")) return "clubs" as const;
    return "items" as const;
  }, [baseKey]);

  const enPluralMap: Record<string, string> = {
    clubs: "clubs",
    teams: "teams",
    committees: "committees",
    volunteering: "volunteering opportunities",
    mentors: "mentors",
    mentees: "mentees",
    items: "items",
  };
  const frPluralMap: Record<string, string> = {
    clubs: "clubs",
    teams: "équipes",
    committees: "comités",
    volunteering: "activités de bénévolat",
    mentors: "mentors",
    mentees: "mentorés",
    items: "éléments",
  };
  const backToListLabel = isFR
    ? categoryKey === "items"
      ? "Retour à la liste"
      : `Retour à la liste des ${frPluralMap[categoryKey]}`
    : categoryKey === "items"
    ? "Back to list"
    : `Back to list of ${enPluralMap[categoryKey]}`;

  // Singular maps for clearer input labels/placeholders
  const enSingularMap: Record<string, string> = {
    clubs: "club",
    teams: "team",
    committees: "committee",
    volunteering: "volunteering opportunity",
    mentors: "mentor",
    mentees: "mentee",
    items: "item",
  };
  const frSingularMap: Record<string, string> = {
    clubs: "club",
    teams: "équipe",
    committees: "comité",
    volunteering: "activité de bénévolat",
    mentors: "mentor",
    mentees: "mentoré",
    items: "élément",
  };
  const capFirst = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const enSingular = enSingularMap[categoryKey];
  const frSingular = frSingularMap[categoryKey];
  const nameLabelDynamic = isFR ? `Nom du ${frSingular}` : `${capFirst(enSingular)} name`;
  const namePlaceholderDynamic = isFR
    ? (categoryKey === "teams"
        ? `Entrez le nom de l'équipe...`
        : categoryKey === "volunteering"
        ? `Entrez le nom de l'activité de bénévolat...`
        : categoryKey === "items" || categoryKey === "mentees"
        ? `Entrez le nom de l'${frSingular}...`
        : `Entrez le nom du ${frSingular}...`)
    : `Enter ${enSingular} name...`;
  const listTitleDynamic = isFR ? `Vos ${frPluralMap[categoryKey]}` : `Your ${enPluralMap[categoryKey]}`;
  const addNewDynamic = isFR ? `Ajouter un nouvel élément` : `Add new ${enSingular}`;

  const L = {
    descriptionTab: isFR ? "Description" : "Description",
    notesTab: isFR ? "Notes" : "Notes",
    todoTab: isFR ? "To Do List" : "To Do List",
    trackerTab: isFR ? "Tracker" : "Tracker",
    description: isFR ? "Description" : "Description",
    notes: isFR ? "Notes" : "Notes",
    listTitle: listTitleDynamic,
    addNew: addNewDynamic,
    nameLabel: nameLabelDynamic,
    namePlaceholder: namePlaceholderDynamic,
    create: isFR ? "Créer" : "Create",
    open: isFR ? "Ouvrir" : "Open",
    remove: isFR ? "Supprimer" : "Remove",
    backToList: backToListLabel,
    emptyList: isFR ? "Aucun élément pour le moment" : "No items yet",
    add: isFR ? "Add" : "Add",
    cancel: isFR ? "Cancel" : "Cancel",
    save: isFR ? "Save" : "Save",
    addTaskPlaceholder: isFR ? "Add a task..." : "Add a task...",
    taskDeadline: isFR ? "Deadline" : "Deadline",
    moveLeft: isFR ? "Move left" : "Move left",
    moveRight: isFR ? "Move right" : "Move right",
    del: isFR ? "Delete" : "Delete",
    none: isFR ? "No items" : "No items",
    columns: (
      isFR
        ? [
            { key: "todo", label: "À faire" },
            { key: "inprogress", label: "En cours" },
            { key: "done", label: "Terminé" },
          ]
        : [
            { key: "todo", label: "To do" },
            { key: "inprogress", label: "In progress" },
            { key: "done", label: "Done" },
          ]
    ),
  } as const;

  interface ExtraData {
    description: string;
    notes: string;
    tasks: ExtraTask[];
    createdAt: number;
    updatedAt: number;
  }

  const now = Date.now();
  const initial: ExtraData = { description: "", notes: "", tasks: [], createdAt: now, updatedAt: now };
  // Per-entity storage key
  const detailsKey = `${storagePrefix}:entity:${current ? current.id : "none"}`;
  const [store, setStore] = useLocalStorage<any>(detailsKey, initial);
  const data: ExtraData = useMemo(() => {
    if (store && typeof store === "object" && !Array.isArray(store) && "tasks" in store) return store as ExtraData;
    return initial;
  }, [store]);

  const update = (patch: Partial<ExtraData>) => {
    setStore((prev: any) => {
      const base: ExtraData = prev && typeof prev === "object" && !Array.isArray(prev) ? prev : initial;
      return { ...base, ...patch, updatedAt: Date.now() };
    });
  };

  // Entity actions
  const createEntity = () => {
    const name = nameDraft.trim();
    if (!name) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const e: ExtraEntity = { id, name, createdAt: Date.now() };
    setEntities([e, ...(entities || [])]);
    setSelectedId(id);
    setNameDraft("");
  };
  const openEntity = (id: string) => setSelectedId(id);
  const backToList = () => setSelectedId(null);
  const removeEntity = (id: string) => {
    setEntities((prev) => (prev || []).filter((x) => x.id !== id));
    // Remove its detail storage
    try { window.localStorage.removeItem(`${storagePrefix}:entity:${id}`); } catch {}
    if (selectedId === id) setSelectedId(null);
  };

  // To-do editor state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const addTask = () => {
    const title = taskTitle.trim();
    if (!title) return;
    const t: ExtraTask = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title, status: "todo", createdAt: Date.now(), deadline: taskDeadline || undefined };
    update({ tasks: [t, ...(data.tasks || [])] });
    setTaskTitle("");
    setTaskDeadline("");
  };

  const setTaskStatus = (tid: string, status: ExtraTaskStatus) => {
    update({ tasks: (data.tasks || []).map((t) => (t.id === tid ? { ...t, status } : t)) });
  };
  const removeTask = (tid: string) => {
    update({ tasks: (data.tasks || []).filter((t) => t.id !== tid) });
  };

  const groups = useMemo(() => ({
    todo: (data.tasks || []).filter((t) => t.status === "todo"),
    inprogress: (data.tasks || []).filter((t) => t.status === "inprogress"),
    done: (data.tasks || []).filter((t) => t.status === "done"),
  }), [data.tasks]);

  const limit = 1000;
  const descWords = useMemo(() => wordCount(data.description || ""), [data.description]);
  const notesWords = useMemo(() => wordCount(data.notes || ""), [data.notes]);

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-4">
          <h2 className="text-2xl font-semibold text-[#1877F2]">{title}</h2>
          <p className="text-sm text-gray-600">{byline}</p>
          {current && (
            <p className="text-sm text-blue-900/80 mt-1">{current.name}</p>
          )}
        </header>

        {/* If no entity selected: show create + list */}
        {!current && (
          <Card className="mb-6">
            <CardHeader>
              <div className="text-blue-900/80 font-semibold">{L.addNew}</div>
              <CardDescription>{L.listTitle}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2 sm:grid-cols-[1fr_auto] items-end">
                <div>
                  <Label htmlFor="extra-name">{L.nameLabel}</Label>
                  <Input id="extra-name" value={nameDraft} onChange={(e) => setNameDraft(e.target.value)} placeholder={L.namePlaceholder} />
                </div>
                <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={createEntity}>{L.create}</Button>
              </div>
              <Separator />
              <div className="space-y-2">
                {(entities || []).length === 0 ? (
                  <div className="text-sm text-gray-500">{L.emptyList}</div>
                ) : (
                  (entities || []).map((e) => (
                    <div key={e.id} className="flex items-center justify-between rounded border p-2 bg-white">
                      <div className="text-sm text-blue-900/90 truncate">{e.name}</div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="secondary" onClick={() => openEntity(e.id)}>{L.open}</Button>
                        <Button size="sm" variant="destructive" onClick={() => removeEntity(e.id)}>{L.remove}</Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Detail view with tabs */}
        {current && (
          <Card>
            <CardContent>
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm text-blue-900/80">{current.name}</div>
                <Button variant="outline" onClick={backToList}>{L.backToList}</Button>
              </div>
              <Tabs defaultValue="description" className="w-full">
                <TabsList className="flex flex-wrap">
                  <TabsTrigger value="description">{L.descriptionTab}</TabsTrigger>
                  <TabsTrigger value="notes">{L.notesTab}</TabsTrigger>
                  <TabsTrigger value="todo">{L.todoTab}</TabsTrigger>
                  <TabsTrigger value="tracker">{L.trackerTab}</TabsTrigger>
                </TabsList>

                <TabsContent value="description" className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="desc-text">{L.description}</Label>
                    <Textarea
                      id="desc-text"
                      value={data.description || ""}
                      onChange={(e) => update({ description: e.target.value })}
                      rows={6}
                      placeholder={L.description}
                    />
                    <div className="text-xs text-muted-foreground mt-1">{descWords}/{limit} words</div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon" title={isFR ? "Modifier" : "Edit"}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600" title={L.remove} onClick={() => update({ description: "" })}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => update({ description: data.description || "" })}>{L.save}</Button>
                  </div>
                </TabsContent>

                <TabsContent value="notes" className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="notes-text">{L.notes}</Label>
                    <Textarea
                      id="notes-text"
                      value={data.notes || ""}
                      onChange={(e) => update({ notes: e.target.value })}
                      rows={6}
                      placeholder={L.notes}
                    />
                    <div className="text-xs text-muted-foreground mt-1">{notesWords}/{limit} words</div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon" title={isFR ? "Modifier" : "Edit"}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-600" title={L.remove} onClick={() => update({ notes: "" })}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => update({ notes: data.notes || "" })}>{L.save}</Button>
                  </div>
                </TabsContent>

                <TabsContent value="todo" className="mt-4 space-y-3">
                  <div className="flex gap-2 flex-wrap items-center">
                    <Input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder={L.addTaskPlaceholder} />
                    <Label htmlFor="extra-deadline" className="text-sm text-gray-600 whitespace-nowrap">{L.taskDeadline}</Label>
                    <Input id="extra-deadline" type="date" value={taskDeadline} onChange={(e) => setTaskDeadline(e.target.value)} className="max-w-[180px]" />
                    <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" type="button" onClick={addTask}>
                      <PlusCircle className="mr-2 h-4 w-4" /> {L.add}
                    </Button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-3">
                    {L.columns.map((col: any) => (
                      <div key={col.key} className="rounded border bg-white p-3">
                        <div className="font-semibold mb-2 text-blue-900">{col.label}</div>
                        <div className="space-y-2">
                          {groups[col.key].length === 0 && (
                            <div className="text-sm text-gray-500">{L.none}</div>
                          )}
                          {groups[col.key].map((t: any) => (
                            <div key={t.id} className="rounded border border-blue-200 p-2">
                              <div className="flex items-center justify-between">
                                <div className="mr-2 min-w-0 flex flex-col">
                                  <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                                  {t.deadline && (
                                    <div className="text-xs text-gray-500 truncate">{(isFR ? "Échéance" : "Due")}: {new Date(t.deadline).toLocaleDateString(isFR ? "fr-FR" : undefined)}</div>
                                  )}
                                </div>
                                <div className="flex items-center gap-1">
                                  {col.key !== "todo" && (
                                    <Button size="sm" variant="ghost" onClick={() => setTaskStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>←</Button>
                                  )}
                                  {col.key !== "done" && (
                                    <Button size="sm" variant="ghost" onClick={() => setTaskStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>→</Button>
                                  )}
                                  <Button size="icon" variant="ghost" title={isFR ? "Modifier" : "Edit"} onClick={() => setEditingTaskId(editingTaskId === t.id ? null : t.id)}>
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                  <Button size="icon" variant="ghost" className="text-red-600" onClick={() => removeTask(t.id)} title={L.del}>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              {editingTaskId === t.id && (
                                <div className="mt-2 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 items-end">
                                  <Input value={t.title} onChange={(e) => update({ tasks: (data.tasks || []).map((x: any) => x.id === t.id ? { ...x, title: e.target.value } : x) })} />
                                  <Input type="date" value={t.deadline || ""} onChange={(e) => update({ tasks: (data.tasks || []).map((x: any) => x.id === t.id ? { ...x, deadline: e.target.value } : x) })} className="max-w-[180px]" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="tracker" className="mt-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    {L.columns.map((col: any) => (
                      <div key={col.key} className="rounded-md border-2 border-blue-200 bg-blue-50">
                        <div className="px-3 py-2 font-semibold text-blue-900 border-b">{col.label}</div>
                        <div className="p-3 space-y-2 min-h-[160px]">
                          {groups[col.key].length === 0 && (
                            <div className="text-sm text-gray-500">{L.none}</div>
                          )}
                          {groups[col.key].map((t: any) => (
                            <div key={t.id} className="rounded bg-white p-2 border shadow-sm">
                              <div className="flex items-center justify-between">
                                <div className="mr-2 min-w-0 flex flex-col">
                                  <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                                  {t.deadline && (
                                    <div className="text-xs text-gray-500 truncate">{(isFR ? "Échéance" : "Due")}: {new Date(t.deadline).toLocaleDateString(isFR ? "fr-FR" : undefined)}</div>
                                  )}
                                </div>
                                <div className="flex items-center gap-1">
                                  {col.key !== "todo" && (
                                    <Button size="sm" variant="ghost" onClick={() => setTaskStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>←</Button>
                                  )}
                                  {col.key !== "done" && (
                                    <Button size="sm" variant="ghost" onClick={() => setTaskStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>→</Button>
                                  )}
                                  <Button size="icon" variant="ghost" title={isFR ? "Modifier" : "Edit"} onClick={() => setEditingTaskId(editingTaskId === t.id ? null : t.id)}>
                                    <Pencil className="h-4 w-4" />
                                  </Button>
                                  <Button size="icon" variant="ghost" className="text-red-600" onClick={() => removeTask(t.id)} title={L.del}>
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                              {editingTaskId === t.id && (
                                <div className="mt-2 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 items-end">
                                  <Input value={t.title} onChange={(e) => update({ tasks: (data.tasks || []).map((x: any) => x.id === t.id ? { ...x, title: e.target.value } : x) })} />
                                  <Input type="date" value={t.deadline || ""} onChange={(e) => update({ tasks: (data.tasks || []).map((x: any) => x.id === t.id ? { ...x, deadline: e.target.value } : x) })} className="max-w-[180px]" />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}