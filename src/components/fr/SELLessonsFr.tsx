import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { SELLesson } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Heart, Users, Brain, Target, MessageCircle } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

const SELLessonsFr = () => {
  const [selLessons, setSELLessons] = useLocalStorage<SELLesson[]>("selLessons", []);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    activities: "",
    duration: 30,
    ageGroup: "",
  });

  const selCategories = [
    { value: "self-awareness", label: "Conscience de Soi", icon: <Brain className="w-4 h-4" /> },
    { value: "self-management", label: "Gestion de Soi", icon: <Target className="w-4 h-4" /> },
    { value: "social-awareness", label: "Conscience Sociale", icon: <Users className="w-4 h-4" /> },
    { value: "relationship-skills", label: "Compétences Relationnelles", icon: <Heart className="w-4 h-4" /> },
    { value: "responsible-decision-making", label: "Prise de Décision Responsable", icon: <MessageCircle className="w-4 h-4" /> },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setSELLessons(
        selLessons.map((lesson) =>
          lesson.id === editingId
            ? {
                ...lesson,
                ...formData,
                updatedAt: new Date().toISOString(),
              }
            : lesson
        )
      );
      setEditingId(null);
    } else {
      const newLesson: SELLesson = {
        id: crypto.randomUUID(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSELLessons([newLesson, ...selLessons]);
    }

    setFormData({
      title: "",
      category: "",
      description: "",
      activities: "",
      duration: 30,
      ageGroup: "",
    });
    setIsAdding(false);
  };

  const handleEdit = (lesson: SELLesson) => {
    setFormData({
      title: lesson.title,
      category: lesson.category,
      description: lesson.description,
      activities: lesson.activities,
      duration: lesson.duration,
      ageGroup: lesson.ageGroup,
    });
    setEditingId(lesson.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setSELLessons(selLessons.filter((lesson) => lesson.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      title: "",
      category: "",
      description: "",
      activities: "",
      duration: 30,
      ageGroup: "",
    });
  };

  const getCategoryIcon = (category: string) => {
    const cat = selCategories.find((c) => c.value === category);
    return cat?.icon || <Brain className="w-4 h-4" />;
  };

  const getCategoryLabel = (category: string) => {
    const cat = selCategories.find((c) => c.value === category);
    return cat?.label || category;
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">Leçons SEL</h1>
        <p className="text-gray-600">
          Apprentissage Social et Émotionnel - Développer les compétences émotionnelles et sociales des élèves
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une Nouvelle Leçon SEL
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Modifier la Leçon SEL" : "Nouvelle Leçon SEL"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Titre de la Leçon</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="ex., Comprendre et Gérer les Émotions"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Catégorie SEL</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {selCategories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <div className="flex items-center">
                          {cat.icon}
                          <span className="ml-2">{cat.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="ageGroup">Groupe d'Âge</Label>
                <Input
                  id="ageGroup"
                  value={formData.ageGroup}
                  onChange={(e) =>
                    setFormData({ ...formData, ageGroup: e.target.value })
                  }
                  placeholder="ex., 8-10 ans, Secondaire 1-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="duration">Durée (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) =>
                    setFormData({ ...formData, duration: parseInt(e.target.value) || 30 })
                  }
                  min="5"
                  max="120"
                  required
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Décrivez les objectifs et le contenu de la leçon..."
                  className="min-h-[100px]"
                  required
                />
              </div>

              <div>
                <Label htmlFor="activities">Activités</Label>
                <Textarea
                  id="activities"
                  value={formData.activities}
                  onChange={(e) =>
                    setFormData({ ...formData, activities: e.target.value })
                  }
                  placeholder="Listez les activités et exercices pour cette leçon..."
                  className="min-h-[120px]"
                  required
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Mettre à Jour" : "Enregistrer"} la Leçon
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
        {selLessons.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              Aucune leçon SEL pour le moment. Commencez par ajouter votre première leçon!
            </CardContent>
          </Card>
        ) : (
          selLessons.map((lesson) => (
            <Card key={lesson.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getCategoryIcon(lesson.category)}
                      <span className="text-sm font-medium text-[#1877f2]">
                        {getCategoryLabel(lesson.category)}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{lesson.title}</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      {lesson.ageGroup} • {lesson.duration} minutes
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(lesson)}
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
                          <AlertDialogTitle>Supprimer la Leçon SEL</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer cette leçon? Cette
                            action ne peut pas être annulée.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(lesson.id)}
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
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-700 mb-1">
                      Description
                    </h4>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-gray-700 mb-1">
                      Activités
                    </h4>
                    <p className="text-sm text-gray-600 whitespace-pre-line">
                      {lesson.activities}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default SELLessonsFr;
