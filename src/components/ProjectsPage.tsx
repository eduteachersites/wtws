import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, PlusCircle, Trash2, Pencil } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useEffect } from "react";

// Simple project + tasks model (kept local to this file)
export type ProjectTaskStatus = "todo" | "inprogress" | "done";
export interface ProjectTask {
  id: string;
  title: string;
  status: ProjectTaskStatus;
  createdAt: number;
  deadline?: string;
}
export interface ProjectItem {
  id: string;
  title: string;
  description?: string;
  notes?: string;
  tasks: ProjectTask[];
  createdAt: number;
  updatedAt: number;
}

interface Props {
  mode?: "school" | "class"; // default: class
}

export default function ProjectsPage({ mode = "class" }: Props) {
  const isFR = typeof window !== "undefined" && (window.location.pathname.startsWith("/fr") || window.location.hash.includes("#/fr/"));

  const L = {
    heading: isFR ? (mode === "school" ? "Projets d'école" : "Projets de classe") : (mode === "school" ? "School Projects" : "Class Projects"),
    sub: isFR
      ? "Créez des projets et gérez la description, les notes, la liste À faire et le suivi (Kanban)."
      : "Create projects and manage description, notes, to-do list, and tracker (Kanban).",
    addBtn: isFR ? (mode === "school" ? "Ajouter un projet d'école" : "Ajouter un projet de classe") : (mode === "school" ? "Add School Project" : "Add Class Project"),
    title: isFR ? "Titre du projet" : "Project Title",
    description: isFR ? "Description" : "Description",
    notes: isFR ? "Notes" : "Notes",
    save: isFR ? "Enregistrer" : "Save",
    cancel: isFR ? "Annuler" : "Cancel",
    add: isFR ? "Ajouter" : "Add",
    addTaskPlaceholder: isFR ? "Ajouter une tâche..." : "Add a task...",
    taskDeadline: isFR ? "Échéance" : "Deadline",
    list: isFR ? "Liste" : "List",
    board: isFR ? "Kanban" : "Kanban",
    columns: (
      isFR
        ? [
            { key: "todo" as ProjectTaskStatus, label: "À faire" },
            { key: "inprogress" as ProjectTaskStatus, label: "En cours" },
            { key: "done" as ProjectTaskStatus, label: "Terminé" },
          ]
        : [
            { key: "todo" as ProjectTaskStatus, label: "To do" },
            { key: "inprogress" as ProjectTaskStatus, label: "In progress" },
            { key: "done" as ProjectTaskStatus, label: "Done" },
          ]
    ),
    none: isFR ? "Aucun élément" : "No items",
    moveLeft: isFR ? "Déplacer à gauche" : "Move left",
    moveRight: isFR ? "Déplacer à droite" : "Move right",
    del: isFR ? "Supprimer" : "Delete",
    descTab: isFR ? "Description du projet" : "Project Description",
    notesTab: isFR ? "Notes du projet" : "Project Notes",
    todoTab: isFR ? "Liste À faire" : "Project To Do List",
    trackerTab: isFR ? "Suivi du projet" : "Project Tracker",
  } as const;

  const storageKeyBase = mode === "school" ? "wtws-school-projects" : "wtws-class-projects";
  // Use a single unified key for EN/FR so data is shared across languages
  const unifiedKey = storageKeyBase;
  const legacyFrKey = `${storageKeyBase}-fr`;
  const [projects, setProjects] = useLocalStorage<ProjectItem[]>(unifiedKey, []);

  // Migrate any legacy FR-only data into the unified key (run once)
  useEffect(() => {
    try {
      const existing = projects || [];
      const legacyRaw = window.localStorage.getItem(legacyFrKey);
      if (!existing.length && legacyRaw) {
        const legacy: ProjectItem[] = JSON.parse(legacyRaw) || [];
        if (legacy.length) {
          setProjects(legacy);
          window.localStorage.removeItem(legacyFrKey);
        }
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  // add: list-only view with selectable project
  const [currentId, setCurrentId] = useState<string | null>(null);
  const current = useMemo(() => (projects || []).find((p) => p.id === currentId) || null, [projects, currentId]);

  const addProject = () => {
    const title = newTitle.trim();
    if (!title) return;
    const now = Date.now();
    const p: ProjectItem = {
      id: `${now}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      description: newDesc.trim() || undefined,
      notes: "",
      tasks: [],
      createdAt: now,
      updatedAt: now,
    };
    setProjects([p, ...(projects || [])]);
    setNewTitle("");
    setNewDesc("");
    setAddOpen(false);
  };

  const updateProject = (id: string, patch: Partial<ProjectItem>) => {
    setProjects((prev) => (prev || []).map((p) => (p.id === id ? { ...p, ...patch, updatedAt: Date.now() } : p)));
  };

  const addTask = (pid: string, title: string, deadline?: string) => {
    const t: ProjectTask = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, title, status: "todo", createdAt: Date.now(), deadline };
    setProjects((prev) => (prev || []).map((p) => (p.id === pid ? { ...p, tasks: [t, ...(p.tasks || [])], updatedAt: Date.now() } : p)));
  };
  const setTaskStatus = (pid: string, tid: string, status: ProjectTaskStatus) => {
    setProjects((prev) => (prev || []).map((p) => (p.id === pid ? { ...p, tasks: (p.tasks || []).map((t) => (t.id === tid ? { ...t, status } : t)), updatedAt: Date.now() } : p)));
  };
  const removeTask = (pid: string, tid: string) => {
    setProjects((prev) => (prev || []).map((p) => (p.id === pid ? { ...p, tasks: (p.tasks || []).filter((t) => t.id !== tid), updatedAt: Date.now() } : p)));
  };
  // add: update task fields (title/deadline)
  const updateTask = (pid: string, tid: string, patch: Partial<ProjectTask>) => {
    setProjects((prev) => (prev || []).map((p) => (
      p.id === pid
        ? { ...p, tasks: (p.tasks || []).map((t) => (t.id === tid ? { ...t, ...patch } : t)), updatedAt: Date.now() }
        : p
    )));
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-6xl mx-auto">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="text-[#1877F2] text-2xl">{L.heading}</CardTitle>
            <CardDescription>{L.sub}</CardDescription>
          </div>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                <PlusCircle className="mr-2 h-4 w-4" /> {L.addBtn}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{L.addBtn}</DialogTitle>
                <DialogDescription>
                  {isFR ? "Renseignez les informations de base du projet." : "Fill in the basic project details."}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="p-title">{L.title}</Label>
                  <Input id="p-title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                </div>
                <div>
                  <Label htmlFor="p-desc">{L.description}</Label>
                  <Textarea id="p-desc" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} rows={4} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddOpen(false)}>{L.cancel}</Button>
                <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={addProject}>{L.add}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="space-y-4">
          {(projects || []).length === 0 ? (
            <div className="text-center text-gray-500 py-10">{isFR ? "Aucun projet pour le moment" : "No projects yet"}</div>
          ) : (
            // list-only view; click View to open details
            !current ? (
              <div className="grid gap-4">
                {(projects || []).map((p) => (
                  <Card key={p.id} className="border hover:shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-[#1877F2] text-xl">{p.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{p.description || (isFR ? "Aucune description" : "No description yet")}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-end">
                        <Button variant="outline" onClick={() => setCurrentId(p.id)}>
                          {isFR ? "Voir" : "View"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card key={current.id} className="border hover:shadow-sm">
                <CardHeader className="flex items-center justify-between">
                  <CardTitle className="text-[#1877F2] text-xl">{current.title}</CardTitle>
                  <Button variant="outline" onClick={() => setCurrentId(null)}>
                    {isFR ? "Retour à la liste" : "Back to list"}
                  </Button>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="desc" className="w-full">
                    <TabsList className="flex flex-wrap">
                      <TabsTrigger value="desc">{L.descTab}</TabsTrigger>
                      <TabsTrigger value="notes">{L.notesTab}</TabsTrigger>
                      <TabsTrigger value="todo">{L.todoTab}</TabsTrigger>
                      <TabsTrigger value="tracker">{L.trackerTab}</TabsTrigger>
                    </TabsList>

                    {/* DESCRIPTION TAB */}
                    <TabsContent value="desc" className="mt-4 space-y-2">
                      <Textarea
                        value={current.description || ""}
                        onChange={(e) => updateProject(current.id, { description: e.target.value })}
                        rows={6}
                        placeholder={L.description}
                      />
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="icon" title={isFR ? "Modifier" : "Edit"}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-600" title={L.del} onClick={() => updateProject(current.id, { description: "" })}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => updateProject(current.id, { description: current.description || "" })}>{L.save}</Button>
                      </div>
                    </TabsContent>

                    {/* NOTES TAB */}
                    <TabsContent value="notes" className="mt-4 space-y-2">
                      <Textarea
                        value={current.notes || ""}
                        onChange={(e) => updateProject(current.id, { notes: e.target.value })}
                        rows={6}
                        placeholder={L.notes}
                      />
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="icon" title={isFR ? "Modifier" : "Edit"}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-red-600" title={L.del} onClick={() => updateProject(current.id, { notes: "" })}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" onClick={() => updateProject(current.id, { notes: current.notes || "" })}>{L.save}</Button>
                      </div>
                    </TabsContent>

                    {/* TODO TAB */}
                    <TabsContent value="todo" className="mt-4 space-y-3">
                      <ProjectTodoEditor
                        isFR={isFR}
                        onAdd={(title, deadline) => addTask(current.id, title, deadline)}
                      />
                      <ProjectListView
                        isFR={isFR}
                        tasks={current.tasks}
                        onSetStatus={(tid, s) => setTaskStatus(current.id, tid, s)}
                        onRemove={(tid) => removeTask(current.id, tid)}
                        onUpdate={(tid, patch) => updateTask(current.id, tid, patch)}
                        L={L}
                      />
                    </TabsContent>

                    {/* TRACKER TAB */}
                    <TabsContent value="tracker" className="mt-4">
                      <ProjectBoard
                        tasks={current.tasks}
                        L={L}
                        onSetStatus={(tid, s) => setTaskStatus(current.id, tid, s)}
                        onRemove={(tid) => removeTask(current.id, tid)}
                        onUpdate={(tid, patch) => updateTask(current.id, tid, patch)}
                      />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ProjectTodoEditor({ isFR, onAdd }: { isFR: boolean; onAdd: (title: string, deadline?: string) => void }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  return (
    <div className="flex gap-2 flex-wrap items-center">
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={isFR ? "Ajouter une tâche..." : "Add a task..."} />
      <Label htmlFor="proj-deadline" className="text-sm text-gray-600 whitespace-nowrap">{isFR ? "Échéance" : "Deadline"}</Label>
      <Input id="proj-deadline" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="max-w-[180px]" />
      <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" type="button" onClick={() => { if (title.trim()) { onAdd(title.trim(), deadline || undefined); setTitle(""); setDeadline(""); } }}>
        <PlusCircle className="mr-2 h-4 w-4" /> {isFR ? "Ajouter" : "Add"}
      </Button>
    </div>
  );
}

function ProjectListView({ tasks, onSetStatus, onRemove, onUpdate, L, isFR }: { tasks: ProjectTask[]; onSetStatus: (id: string, s: ProjectTaskStatus) => void; onRemove: (id: string) => void; onUpdate: (id: string, patch: Partial<ProjectTask>) => void; L: any; isFR: boolean }) {
  const groups = useMemo(() => ({
    todo: (tasks || []).filter((t) => t.status === "todo"),
    inprogress: (tasks || []).filter((t) => t.status === "inprogress"),
    done: (tasks || []).filter((t) => t.status === "done"),
  }), [tasks]);
  const [editingId, setEditingId] = useState<string | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {L.columns.map((col: any) => (
        <div key={col.key} className="rounded border bg-white p-3">
          <div className="font-semibold mb-2 text-blue-900">{col.label}</div>
          <div className="space-y-2">
            {groups[col.key].length === 0 && (
              <div className="text-sm text-gray-500">{L.none}</div>
            )}
            {groups[col.key].map((t: ProjectTask) => (
              <div key={t.id} className="rounded border border-blue-200 p-2">
                <div className="flex items-center justify-between">
                  <div className="mr-2 min-w-0 flex flex-col">
                    <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                    {t.deadline && (
                      <div className="text-xs text-gray-500 truncate">
                        {(L.due || (isFR ? "Échéance" : "Due"))}: {new Date(t.deadline).toLocaleDateString(isFR ? "fr-FR" : undefined)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {col.key !== "todo" && (
                      <Button size="icon" variant="ghost" onClick={() => onSetStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    )}
                    {col.key !== "done" && (
                      <Button size="icon" variant="ghost" onClick={() => onSetStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    )}
                    <Button size="icon" variant="ghost" title={isFR ? "Modifier" : "Edit"} onClick={() => setEditingId(editingId === t.id ? null : t.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-red-600" onClick={() => onRemove(t.id)} title={L.del}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {editingId === t.id && (
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 items-end">
                    <Input value={t.title} onChange={(e) => onUpdate(t.id, { title: e.target.value })} />
                    <Input type="date" value={t.deadline || ""} onChange={(e) => onUpdate(t.id, { deadline: e.target.value })} className="max-w-[180px]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectBoard({ tasks, onSetStatus, onRemove, onUpdate, L }: { tasks: ProjectTask[]; onSetStatus: (id: string, s: ProjectTaskStatus) => void; onRemove: (id: string) => void; onUpdate: (id: string, patch: Partial<ProjectTask>) => void; L: any }) {
  const groups = useMemo(() => ({
    todo: (tasks || []).filter((t) => t.status === "todo"),
    inprogress: (tasks || []).filter((t) => t.status === "inprogress"),
    done: (tasks || []).filter((t) => t.status === "done"),
  }), [tasks]);
  const [editingId, setEditingId] = useState<string | null>(null);
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {L.columns.map((col: any) => (
        <div key={col.key} className="rounded-md border-2 border-blue-200 bg-blue-50">
          <div className="px-3 py-2 font-semibold text-blue-900 border-b">{col.label}</div>
          <div className="p-3 space-y-2 min-h-[160px]">
            {groups[col.key].length === 0 && (
              <div className="text-sm text-gray-500">{L.none}</div>
            )}
            {groups[col.key].map((t: ProjectTask) => (
              <div key={t.id} className="rounded bg-white p-2 border shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="mr-2 min-w-0 flex flex-col">
                    <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                    {t.deadline && (
                      <div className="text-xs text-gray-500 truncate">
                        {(L.due || "Due")}: {new Date(t.deadline).toLocaleDateString(/fr/i.test(L.board) ? "fr-FR" : undefined)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {col.key !== "todo" && (
                      <Button size="icon" variant="ghost" onClick={() => onSetStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    )}
                    {col.key !== "done" && (
                      <Button size="icon" variant="ghost" onClick={() => onSetStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    )}
                    <Button size="icon" variant="ghost" title={"Edit"} onClick={() => setEditingId(editingId === t.id ? null : t.id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-red-600" onClick={() => onRemove(t.id)} title={L.del}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {editingId === t.id && (
                  <div className="mt-2 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 items-end">
                    <Input value={t.title} onChange={(e) => onUpdate(t.id, { title: e.target.value })} />
                    <Input type="date" value={t.deadline || ""} onChange={(e) => onUpdate(t.id, { deadline: e.target.value })} className="max-w-[180px]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}