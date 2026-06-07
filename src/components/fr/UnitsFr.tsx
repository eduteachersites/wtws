import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage, useCourses } from "@/hooks/useLocalStorage";
import { Unit, UnitSegment, Course } from "@/types";
import { Plus, Trash2, Edit2, Save, X } from "lucide-react";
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

const UnitsFr = () => {
  const [units, setUnits] = useLocalStorage<Unit[]>("units", []);
  const [courses] = useCourses();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    courseId: "",
  });
  const [segments, setSegments] = useState<UnitSegment[]>([]);
  const [newSegmentName, setNewSegmentName] = useState("");
  const [newSegmentContent, setNewSegmentContent] = useState("");

  const handleAddUnitClick = () => {
    if (courses.length === 0) {
      alert("Vous devez d'abord ajouter un cours");
      return;
    }
    setIsAdding(true);
  };

  const handleAddSegment = () => {
    if (!newSegmentName.trim()) return;

    const newSegment: UnitSegment = {
      id: crypto.randomUUID(),
      name: newSegmentName,
      content: newSegmentContent,
    };

    setSegments([...segments, newSegment]);
    setNewSegmentName("");
    setNewSegmentContent("");
  };

  const handleRemoveSegment = (segmentId: string) => {
    setSegments(segments.filter((seg) => seg.id !== segmentId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.courseId) {
      alert("Veuillez sélectionner un cours");
      return;
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId
    );

    if (!selectedCourse) {
      alert("Cours sélectionné introuvable. Veuillez réessayer.");
      return;
    }

    if (editingId) {
      setUnits(
        units.map((unit) =>
          unit.id === editingId
            ? {
                ...unit,
                ...formData,
                courseName: selectedCourse.title,
                segments,
                updatedAt: new Date().toISOString(),
              }
            : unit
        )
      );
      setEditingId(null);
    } else {
      const newUnit: Unit = {
        id: crypto.randomUUID(),
        ...formData,
        courseName: selectedCourse.title,
        segments,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setUnits([newUnit, ...units]);
    }

    setFormData({ name: "", topic: "", courseId: "" });
    setSegments([]);
    setIsAdding(false);
  };

  const handleEdit = (unit: Unit) => {
    setFormData({
      name: unit.name,
      topic: unit.topic,
      courseId: unit.courseId,
    });
    setSegments(unit.segments);
    setEditingId(unit.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setUnits(units.filter((unit) => unit.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: "", topic: "", courseId: "" });
    setSegments([]);
    setNewSegmentName("");
    setNewSegmentContent("");
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">Unités</h1>
        <p className="text-gray-600">
          Gérer des unités de plusieurs semaines avec plusieurs segments et composants
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={handleAddUnitClick}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une Nouvelle Unité
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Modifier l'Unité" : "Nouvelle Unité"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="courseId">Cours *</Label>
                <Select
                  value={formData.courseId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, courseId: value })
                  }
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un cours" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map((course: Course) => (
                      <SelectItem key={course.id} value={course.id}>
                        {course.title} - {course.schoolName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="name">Nom de l'Unité</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="ex., Civilisations Anciennes"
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
                  placeholder="ex., Histoire Mondiale"
                  required
                />
              </div>

              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-[#1877f2] mb-4">
                  Segments de l'Unité
                </h3>

                {segments.map((segment, index) => (
                  <Card key={segment.id} className="mb-3 bg-gray-50">
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#1877f2]">
                            Segment {index + 1}: {segment.name}
                          </h4>
                          {segment.content && (
                            <p className="text-sm text-gray-600 mt-1">
                              {segment.content}
                            </p>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveSegment(segment.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-blue-50">
                  <CardContent className="pt-4">
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="segmentName">Nom du Segment</Label>
                        <Input
                          id="segmentName"
                          value={newSegmentName}
                          onChange={(e) => setNewSegmentName(e.target.value)}
                          placeholder="ex., Introduction à l'Égypte"
                        />
                      </div>
                      <div>
                        <Label htmlFor="segmentContent">
                          Description du Segment (Optionnel)
                        </Label>
                        <Textarea
                          id="segmentContent"
                          value={newSegmentContent}
                          onChange={(e) =>
                            setNewSegmentContent(e.target.value)
                          }
                          placeholder="Brève description de ce segment..."
                          className="min-h-[80px]"
                        />
                      </div>
                      <Button
                        type="button"
                        onClick={handleAddSegment}
                        variant="outline"
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Ajouter un Segment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Mettre à Jour" : "Enregistrer"} l'Unité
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
        {units.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              Aucune unité pour le moment. Commencez par ajouter votre première unité!
            </CardContent>
          </Card>
        ) : (
          units.map((unit) => (
            <Card key={unit.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-[#1877f2]">
                      {unit.name}
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Cours: {unit.courseName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Sujet: {unit.topic}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {unit.segments.length} segment
                      {unit.segments.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setExpandedUnitId(
                          expandedUnitId === unit.id ? null : unit.id
                        )
                      }
                    >
                      {expandedUnitId === unit.id ? "Réduire" : "Développer"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(unit)}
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
                          <AlertDialogTitle>Supprimer l'Unité</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer cette unité? Cette
                            action ne peut pas être annulée.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(unit.id)}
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
              {expandedUnitId === unit.id && (
                <CardContent>
                  <div className="space-y-3">
                    {unit.segments.length === 0 ? (
                      <p className="text-gray-500 text-sm">
                        Aucun segment ajouté pour le moment
                      </p>
                    ) : (
                      unit.segments.map((segment, index) => (
                        <Card key={segment.id} className="bg-gray-50">
                          <CardContent className="pt-4">
                            <h4 className="font-semibold text-[#1877f2]">
                              Segment {index + 1}: {segment.name}
                            </h4>
                            {segment.content && (
                              <p className="text-sm text-gray-600 mt-2">
                                {segment.content}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default UnitsFr;
