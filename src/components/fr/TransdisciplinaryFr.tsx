import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage, useCourses } from "@/hooks/useLocalStorage";
import { TransdisciplinaryOpportunity, Course } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Target, BookOpen, Users, CheckSquare, Lightbulb, ClipboardList } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";

const TransdisciplinaryFr = () => {
  const [opportunities, setOpportunities] = useLocalStorage<TransdisciplinaryOpportunity[]>(
    "transdisciplinaryOpportunities",
    []
  );
  const [courses] = useCourses();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    topic: "",
    description: "",
    courseIds: [] as string[],
    objectives: [""],
    materials: [""],
    activities: [{ name: "", duration: 0, description: "" }],
    assessment: "",
    differentiation: "",
    homework: "",
    standards: [""],
    notes: "",
  });

  const maxWords = 500;
  const wordCount = formData.description.trim().split(/\s+/).filter(word => word.length > 0).length;

  const handleAddOpportunityClick = () => {
    if (courses.length < 2) {
      alert("Vous avez besoin d'au moins 2 cours pour créer une opportunité transdisciplinaire");
      return;
    }
    setIsAdding(true);
  };

  const handleCourseToggle = (courseId: string) => {
    const currentIds = formData.courseIds;
    if (currentIds.includes(courseId)) {
      setFormData({
        ...formData,
        courseIds: currentIds.filter(id => id !== courseId)
      });
    } else {
      if (currentIds.length >= 6) {
        alert("Vous pouvez sélectionner jusqu'à 6 cours");
        return;
      }
      setFormData({
        ...formData,
        courseIds: [...currentIds, courseId]
      });
    }
  };

  // ... keep existing helper functions ...

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (wordCount > maxWords) {
      alert(`Veuillez limiter votre description à ${maxWords} mots.`);
      return;
    }

    if (formData.courseIds.length < 2) {
      alert("Veuillez sélectionner au moins 2 cours");
      return;
    }

    const selectedCourses = courses.filter((c: Course) => 
      formData.courseIds.includes(c.id)
    );

    if (selectedCourses.length !== formData.courseIds.length) {
      alert("Certains cours sélectionnés n'ont pas été trouvés. Veuillez réessayer.");
      return;
    }

    const courseNames = selectedCourses.map((c: Course) => c.title);

    const filteredObjectives = formData.objectives.filter(obj => obj.trim() !== "");
    const filteredMaterials = formData.materials.filter(mat => mat.trim() !== "");
    const filteredStandards = formData.standards.filter(std => std.trim() !== "");
    const filteredActivities = formData.activities.filter(act => act.name.trim() !== "");

    if (editingId) {
      setOpportunities(
        opportunities.map((opp) =>
          opp.id === editingId
            ? {
                ...opp,
                ...formData,
                courseNames,
                objectives: filteredObjectives,
                materials: filteredMaterials,
                standards: filteredStandards,
                activities: filteredActivities,
                updatedAt: new Date().toISOString(),
              }
            : opp
        )
      );
      setEditingId(null);
    } else {
      const newOpportunity: TransdisciplinaryOpportunity = {
        id: crypto.randomUUID(),
        ...formData,
        courseNames,
        objectives: filteredObjectives,
        materials: filteredMaterials,
        standards: filteredStandards,
        activities: filteredActivities,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setOpportunities([newOpportunity, ...opportunities]);
    }

    // ... keep reset logic ...
    setIsAdding(false);
  };

  // Add a cancel handler and reset logic (mirrors EN component)
  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      description: "",
      courseIds: [],
      objectives: [""],
      materials: [""],
      activities: [{ name: "", duration: 0, description: "" }],
      assessment: "",
      differentiation: "",
      homework: "",
      standards: [""],
      notes: "",
    });
  };

  // ... keep other handlers ...

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">
          Opportunités d'Enseignement Transdisciplinaire
        </h1>
        <p className="text-gray-600">
          Documenter les moments d'enseignement inter-matières et les expériences d'apprentissage intégrées
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={handleAddOpportunityClick}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une Nouvelle Opportunité
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Modifier l'opportunité transdisciplinaire" : "Nouvelle opportunité transdisciplinaire"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Infos de base */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <input
                    id="date"
                    type="date"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="topic">Sujet *</Label>
                  <Input
                    id="topic"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    placeholder="ex.: Changement climatique et justice sociale"
                    required
                  />
                </div>
              </div>

              <div>
                <Label>Sélectionner les cours (2 à 6) *</Label>
                <div className="border rounded-md p-4 space-y-3 max-h-64 overflow-y-auto">
                  {courses.map((course: Course) => (
                    <div key={course.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={`course-${course.id}`}
                        checked={formData.courseIds.includes(course.id)}
                        onCheckedChange={() => handleCourseToggle(course.id)}
                      />
                      <label
                        htmlFor={`course-${course.id}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {course.title} ({course.subject}) - {course.schoolName}
                      </label>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">Sélectionnés : {formData.courseIds.length} / 6</p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="description">Description de l'opportunité transdisciplinaire *</Label>
                  <span className={`${wordCount > maxWords ? "text-red-500" : "text-gray-500"} text-sm`}>
                    {wordCount} / {maxWords} mots
                  </span>
                </div>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Décrivez l'opportunité transdisciplinaire... (max 500 mots)"
                  className="min-h-[200px]"
                  required
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                  disabled={wordCount > maxWords || formData.courseIds.length < 2}
                >
                  Enregistrer
                </Button>
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Liste simple des opportunités créées */}
      <div className="space-y-4">
        {opportunities.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              Aucune opportunité transdisciplinaire pour le moment. Commencez par en ajouter une !
            </CardContent>
          </Card>
        ) : (
          opportunities.map((opp) => (
            <Card key={opp.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <CardTitle className="text-[#1877f2] text-xl">{opp.topic}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-2">
                  {new Date(opp.date).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })}
                </p>
                <p className="text-sm text-gray-700 mb-2">Cours : {(opp as any).courseNames?.join(" • ") || ""}</p>
                <p className="text-gray-700 whitespace-pre-wrap">{opp.description}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* ... keep rest of component with French translations ... */}
    </div>
  );
};

export default TransdisciplinaryFr;