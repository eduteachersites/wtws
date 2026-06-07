import React, { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight, PlusCircle, Trash2 } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Label } from "@/components/ui/label";

// To-Do with List + Kanban views (EN/FR auto)
export type TodoStatus = "todo" | "inprogress" | "done";
export type TodoItem = {
  id: string;
  title: string;
  status: TodoStatus;
  createdAt: number;
  deadline?: string; // YYYY-MM-DD
};

export default function PlanningTodo() {
  const isFR = typeof window !== "undefined" && (window.location.pathname.startsWith("/fr") || window.location.hash.includes("/fr/"));

  const L = {
    heading: isFR ? "À faire" : "Just To-Dos",
    sub: isFR
      ? "Organisez les tâches par statut. Passez en Kanban pour une vue en colonnes."
      : "Organize tasks by status. Switch to Kanban for column view.",
    addPlaceholder: isFR ? "Ajouter une tâche..." : "Add a task...",
    add: isFR ? "Ajouter" : "Add",
    list: isFR ? "Liste" : "List",
    board: isFR ? "Kanban" : "Kanban",
    deadline: isFR ? "Échéance" : "Deadline",
    taskDeadline: isFR ? "Échéance de la tâche" : "Task Deadline",
    due: isFR ? "Échéance" : "Due",
    upcoming: isFR ? "Échéances à venir (5 jours)" : "Upcoming deadlines (next 5 days)",
    columns: (
      isFR
        ? [
            { key: "todo" as TodoStatus, label: "À faire" },
            { key: "inprogress" as TodoStatus, label: "En cours" },
            { key: "done" as TodoStatus, label: "Terminé" },
          ]
        : [
            { key: "todo" as TodoStatus, label: "To do" },
            { key: "inprogress" as TodoStatus, label: "In progress" },
            { key: "done" as TodoStatus, label: "Done" },
          ]
    ),
    none: isFR ? "Aucun élément" : "No items",
    moveLeft: isFR ? "Déplacer à gauche" : "Move left",
    moveRight: isFR ? "Déplacer à droite" : "Move right",
    del: isFR ? "Supprimer" : "Delete",
  } as const;

  // Unified, language-agnostic storage key (auto-shared EN/FR)
  const storageKey = "wtws-planning-todos";
  const [todos, setTodos] = useLocalStorage<TodoItem[]>(storageKey, []);
  // Migrate legacy keys (planning_todos / planning_todos_fr) into unified key
  React.useEffect(() => {
    try {
      const getVal = (k: string): TodoItem[] => {
        const raw = window.localStorage.getItem(k);
        if (!raw) return [];
        const parsed: any = JSON.parse(raw);
        const val = parsed && typeof parsed === "object" && "value" in parsed ? parsed.value : parsed;
        return Array.isArray(val) ? (val as TodoItem[]) : [];
      };
      const en = getVal("planning_todos");
      const fr = getVal("planning_todos_fr");
      if ((en.length || fr.length) && (todos?.length || 0) === 0) {
        const mergedMap = new Map<string, TodoItem>();
        [...en, ...fr].forEach((t) => mergedMap.set(t.id, t));
        const merged = Array.from(mergedMap.values());
        if (merged.length) setTodos(merged);
        try { window.localStorage.removeItem("planning_todos"); } catch {}
        try { window.localStorage.removeItem("planning_todos_fr"); } catch {}
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);
  const [newTodo, setNewTodo] = useState("");
  const [newDeadline, setNewDeadline] = useState("");

  const groups = useMemo(() => ({
    todo: (todos || []).filter((t) => t.status === "todo"),
    inprogress: (todos || []).filter((t) => t.status === "inprogress"),
    done: (todos || []).filter((t) => t.status === "done"),
  }), [todos]);

  const upcoming = useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(start);
    end.setDate(end.getDate() + 5);
    return (todos || [])
      .filter((t) => !!t.deadline)
      .filter((t) => {
        const d = new Date(t.deadline as string);
        return d >= start && d <= end;
      })
      .sort((a, b) => new Date(a.deadline as string).getTime() - new Date(b.deadline as string).getTime());
  }, [todos]);

  const addTodo = () => {
    const title = newTodo.trim();
    if (!title) return;
    const item: TodoItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      status: "todo",
      createdAt: Date.now(),
      deadline: newDeadline || undefined,
    };
    setTodos([item, ...(todos || [])]);
    setNewTodo("");
    setNewDeadline("");
  };

  const setStatus = (id: string, status: TodoStatus) => {
    setTodos((prev) => (prev || []).map((t) => (t.id === id ? { ...t, status } : t)));
  };
  const removeTodo = (id: string) => {
    setTodos((prev) => (prev || []).filter((t) => t.id !== id));
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-5xl mx-auto">
        <CardHeader>
          <h2 className="text-[#1877F2] text-2xl font-semibold">{L.heading}</h2>
          <CardDescription>{L.sub}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 flex-wrap items-center">
            <Input
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder={L.addPlaceholder}
            />
            <Label htmlFor="todo-deadline" className="text-sm text-gray-600 whitespace-nowrap">
              {L.taskDeadline}
            </Label>
            <Input
              id="todo-deadline"
              type="date"
              value={newDeadline}
              onChange={(e) => setNewDeadline(e.target.value)}
              aria-label={L.deadline}
              className="max-w-[180px]"
            />
            <Button className="bg-[#42B72A] hover:bg-[#36A420] text-white" type="button" onClick={addTodo}>
              <PlusCircle className="mr-2 h-4 w-4" /> {L.add}
            </Button>
          </div>

          <Tabs defaultValue="list">
            <TabsList>
              <TabsTrigger value="list">{L.list}</TabsTrigger>
              <TabsTrigger value="board">{L.board}</TabsTrigger>
            </TabsList>

            <TabsContent value="list" className="mt-4">
              <div className="grid gap-4 md:grid-cols-3">
                {L.columns.map((col) => (
                  <div key={col.key} className="rounded border bg-white p-3">
                    <div className="font-semibold mb-2 text-blue-900">{col.label}</div>
                    <div className="space-y-2">
                      {groups[col.key].length === 0 && (
                        <div className="text-sm text-gray-500">{L.none}</div>
                      )}
                      {groups[col.key].map((t) => (
                        <div key={t.id} className="rounded border border-blue-200 p-2 flex items-center justify-between">
                          <div className="mr-2 min-w-0 flex flex-col">
                            <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                            {t.deadline && (
                              <div className="text-xs text-gray-500 truncate">
                                {L.due}: {new Date(t.deadline).toLocaleDateString(isFR ? "fr-FR" : undefined)}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {col.key !== "todo" && (
                              <Button size="icon" variant="ghost" onClick={() => setStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>
                                <ChevronLeft className="h-4 w-4" />
                              </Button>
                            )}
                            {col.key !== "done" && (
                              <Button size="icon" variant="ghost" onClick={() => setStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>
                                <ChevronRight className="h-4 w-4" />
                              </Button>
                            )}
                            <Button size="icon" variant="ghost" className="text-red-600" onClick={() => removeTodo(t.id)} title={L.del}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="board" className="mt-4">
              <div className="grid gap-4 md:grid-cols-3">
                {L.columns.map((col) => (
                  <div key={col.key} className="rounded-md border-2 border-blue-200 bg-blue-50">
                    <div className="px-3 py-2 font-semibold text-blue-900 border-b">{col.label}</div>
                    <div className="p-3 space-y-2 min-h-[160px]">
                      {groups[col.key].length === 0 && (
                        <div className="text-sm text-gray-500">{L.none}</div>
                      )}
                      {groups[col.key].map((t) => (
                        <div key={t.id} className="rounded bg-white p-2 border shadow-sm flex items-center justify-between">
                          <div className="mr-2 min-w-0 flex flex-col">
                            <div className="text-sm text-blue-900/90 truncate">{t.title}</div>
                            {t.deadline && (
                              <div className="text-xs text-gray-500 truncate">
                                {L.due}: {new Date(t.deadline).toLocaleDateString(isFR ? "fr-FR" : undefined)}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            {col.key !== "todo" && (
                              <Button size="icon" variant="ghost" onClick={() => setStatus(t.id, col.key === "inprogress" ? "todo" : "inprogress")} title={L.moveLeft}>
                                <ChevronLeft className="h-4 w-4" />
                              </Button>
                            )}
                            {col.key !== "done" && (
                              <Button size="icon" variant="ghost" onClick={() => setStatus(t.id, col.key === "todo" ? "inprogress" : "done")} title={L.moveRight}>
                                <ChevronRight className="h-4 w-4" />
                              </Button>
                            )}
                            <Button size="icon" variant="ghost" className="text-red-600" onClick={() => removeTodo(t.id)} title={L.del}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 pt-4 border-t border-gray-200">
            <h2 className="text-blue-900 text-2xl font-semibold mb-2">{L.upcoming}</h2>
            {upcoming.length === 0 ? (
              <div className="text-sm text-gray-500">{L.none}</div>
            ) : (
              <ul className="space-y-2">
                {upcoming.map((t) => (
                  <li key={t.id} className="flex items-center justify-between text-sm">
                    <span className="truncate mr-2 text-blue-900/90">{t.title}</span>
                    <span className="text-xs text-gray-600 whitespace-nowrap">
                      {new Date(t.deadline as string).toLocaleDateString(isFR ? "fr-FR" : undefined)}
                    </span>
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