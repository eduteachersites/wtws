import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Reflection } from "@/types";
import { Plus, Trash2, Edit2, Save, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const ReflectionsFr = () => {
  const [reflections, setReflections] = useLocalStorage<Reflection[]>(
    "reflections",
    []
  );
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    topic: "",
    content: "",
  });
  const [viewItem, setViewItem] = useState<Reflection | null>(null);

  const wordCount = formData.content.trim().split(/\s+/).filter(Boolean).length;
  const maxWords = 1500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (wordCount > maxWords) {
      alert(`Veuillez limiter votre réflexion à ${maxWords} mots.`);
      return;
    }

    if (editingId) {
      setReflections(
        reflections.map((reflection) =>
          reflection.id === editingId
            ? {
                ...reflection,
                ...formData,
                wordCount,
                updatedAt: new Date().toISOString(),
              }
            : reflection
        )
      );
      setEditingId(null);
    } else {
      const newReflection: Reflection = {
        id: crypto.randomUUID(),
        ...formData,
        wordCount,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setReflections([newReflection, ...reflections]);
    }

    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      content: "",
    });
    setIsAdding(false);
  };

  const handleEdit = (reflection: Reflection) => {
    setFormData({
      date: reflection.date,
      topic: reflection.topic,
      content: reflection.content,
    });
    setEditingId(reflection.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setReflections(reflections.filter((reflection) => reflection.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      content: "",
    });
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">
          Réflexions d'Enseignant
        </h1>
        <p className="text-gray-600">
          Enregistrez vos pensées, apprentissages et expériences en tant qu'éducateur
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une Nouvelle Réflexion
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Modifier la Réflexion" : "Nouvelle Réflexion"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  required
                />
              </div>

              <div>
                <Label htmlFor="topic">Sujet</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData({ ...formData, topic: e.target.value })
                  }
                  placeholder="De quoi parle cette réflexion?"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="content">Réflexion</Label>
                  <span
                    className={`text-sm ${
                      wordCount > maxWords ? "text-red-500" : "text-gray-500"
                    }`}
                  >
                    {wordCount} / {maxWords} mots
                  </span>
                </div>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Écrivez votre réflexion ici... (jusqu'à 1500 mots)"
                  className="min-h-[300px]"
                  required
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                  disabled={wordCount > maxWords}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Mettre à Jour" : "Enregistrer"} la Réflexion
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                >
                  <X className="w-4 h-4 mr-2" />
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {reflections.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              Aucune réflexion pour le moment. Commencez par ajouter votre première réflexion!
            </CardContent>
          </Card>
        ) : (
          reflections.map((reflection) => (
            <Card key={reflection.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-[#1877f2]">
                      {reflection.topic}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(reflection.date).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewItem(reflection)}
                    >
                      Voir
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(reflection)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Supprimer la Réflexion</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer cette réflexion?
                            Cette action ne peut pas être annulée.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(reflection.id)}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">{reflection.wordCount} mots</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.topic}</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-600 mb-2">{viewItem ? new Date(viewItem.date).toLocaleDateString('fr-FR') : ''}</div>
          <div className="whitespace-pre-wrap text-blue-950">{viewItem?.content}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ReflectionsFr;