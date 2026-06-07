import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LessonPlan, Course } from "@/types";
import { useLessonPlans, useCourses } from "@/hooks/useLocalStorage";
import { PlusCircle, Trash2, FileText, Calendar, Clock, BookOpen, Edit } from "lucide-react";

const LessonPlanningFr = () => {
  const [lessonPlans, setLessonPlans] = useLessonPlans();
  const [courses] = useCourses();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<LessonPlan | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    courseId: "",
    date: "",
    day: "",
    generalSubject: "",
    duration: 50,
    generalOutcome: "",
    specificOutcome: "",
    lessonObjective: "",
    materials: [""],
    resources: [""],
    differentiation: "",
    hook: "",
    priorKnowledge: "",
    teachingActivities: "",
    consolidation: "",
    assessment: "",
    groupWork: "",
    independentWork: "",
    selLesson: "",
    notes: "",
    reflection: "",
    // NOUVEAU: champs Opportunités (max 200 mots chacun)
    transdisciplinaryOpp: "",
    socialEmotionalOpp: "",
    playGamesOpp: "",
    outdoorsOpp: "",
    artsIntegrationOpp: "",
    inquiryBasedOpp: "",
    stemOpp: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      courseId: "",
      date: "",
      day: "",
      generalSubject: "",
      duration: 50,
      generalOutcome: "",
      specificOutcome: "",
      lessonObjective: "",
      materials: [""],
      resources: [""],
      differentiation: "",
      hook: "",
      priorKnowledge: "",
      teachingActivities: "",
      consolidation: "",
      assessment: "",
      groupWork: "",
      independentWork: "",
      selLesson: "",
      notes: "",
      reflection: "",
      // NOUVEAU: champs Opportunités
      transdisciplinaryOpp: "",
      socialEmotionalOpp: "",
      playGamesOpp: "",
      outdoorsOpp: "",
      artsIntegrationOpp: "",
      inquiryBasedOpp: "",
      stemOpp: "",
    });
    setEditingLesson(null);
  };

  // Compteur de mots
  const countWords = (text: string) => (text ? text.trim().split(/\s+/).filter(Boolean).length : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Valider <= 200 mots par champ Opportunité
    const limits: { key: keyof typeof formData; label: string }[] = [
      { key: "transdisciplinaryOpp", label: "Opportunité transdisciplinaire" },
      { key: "socialEmotionalOpp", label: "Opportunité socioémotionnelle" },
      { key: "playGamesOpp", label: "Opportunité jeux" },
      { key: "outdoorsOpp", label: "Opportunité plein air" },
      { key: "artsIntegrationOpp", label: "Opportunité d'intégration des arts" },
      { key: "inquiryBasedOpp", label: "Opportunité d'apprentissage par enquête" },
      { key: "stemOpp", label: "Opportunité STIM" },
    ];
    for (const { key, label } of limits) {
      if (countWords((formData as any)[key]) > 200) {
        alert(`${label} doit contenir 200 mots ou moins.`);
        return;
      }
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId,
    );
    if (!selectedCourse) {
      alert("Veuillez sélectionner un cours");
      return;
    }

    const filteredMaterials = formData.materials.filter(
      (mat) => mat.trim() !== "",
    );
    const filteredResources = formData.resources.filter(
      (res) => res.trim() !== "",
    );

    if (editingLesson) {
      const updatedLesson: any = {
        ...editingLesson,
        ...formData,
        courseName: selectedCourse.title,
        materials: filteredMaterials,
        resources: filteredResources,
        updatedAt: new Date().toISOString(),
      };
      setLessonPlans(
        lessonPlans.map((lesson: LessonPlan) =>
          lesson.id === editingLesson.id ? updatedLesson : lesson,
        ),
      );
    } else {
      const newLesson: any = {
        id: Date.now().toString(),
        ...formData,
        courseName: selectedCourse.title,
        materials: filteredMaterials,
        resources: filteredResources,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setLessonPlans([...lessonPlans, newLesson]);
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (lesson: any) => {
    setEditingLesson(lesson);
    setFormData({
      title: lesson.title || "",
      courseId: lesson.courseId,
      date: lesson.date,
      day: lesson.day || "",
      generalSubject: lesson.generalSubject || "",
      duration: lesson.duration,
      generalOutcome: lesson.generalOutcome || "",
      specificOutcome: lesson.specificOutcome || "",
      lessonObjective: lesson.lessonObjective || "",
      materials: lesson.materials && lesson.materials.length > 0 ? lesson.materials : [""],
      resources: lesson.resources && lesson.resources.length > 0 ? lesson.resources : [""],
      differentiation: lesson.differentiation || "",
      hook: lesson.hook || "",
      priorKnowledge: lesson.priorKnowledge || "",
      teachingActivities: lesson.teachingActivities || "",
      consolidation: lesson.consolidation || "",
      assessment: lesson.assessment || "",
      groupWork: lesson.groupWork || "",
      independentWork: lesson.independentWork || "",
      selLesson: lesson.selLesson || "",
      notes: lesson.notes || "",
      reflection: lesson.reflection || "",
      // NOUVEAU: mapper les opportunités si présentes
      transdisciplinaryOpp: lesson.transdisciplinaryOpp || "",
      socialEmotionalOpp: lesson.socialEmotionalOpp || "",
      playGamesOpp: lesson.playGamesOpp || "",
      outdoorsOpp: lesson.outdoorsOpp || "",
      artsIntegrationOpp: lesson.artsIntegrationOpp || "",
      inquiryBasedOpp: lesson.inquiryBasedOpp || "",
      stemOpp: lesson.stemOpp || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce plan de leçon?")) {
      setLessonPlans(
        lessonPlans.filter((lesson: LessonPlan) => lesson.id !== id),
      );
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? parseInt(value) || 0 : value,
    });
  };

  const handleArrayChange = (
    index: number,
    value: string,
    field: "materials" | "resources",
  ) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: "materials" | "resources") => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const removeArrayItem = (
    index: number,
    field: "materials" | "resources",
  ) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
            Planification de Leçons
          </h1>
          <p className="text-gray-600">
            Créer des plans de leçons complets avec le modèle de votre professeur
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => resetForm()}
              disabled={courses.length === 0}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Créer un Plan de Leçon
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingLesson ? "Modifier le Plan de Leçon" : "Créer un Nouveau Plan de Leçon"}
              </DialogTitle>
              <DialogDescription>
                Modèle de planification de cours n° 1
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-6 py-4">
                {/* En-tête du formulaire */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="day">Jour</Label>
                    <Input
                      id="day"
                      name="day"
                      value={formData.day}
                      onChange={handleInputChange}
                      placeholder="Lundi, Mardi, etc."
                    />
                  </div>
                  <div>
                    <Label htmlFor="courseId">Cours/Matière et niveau *</Label>
                    <Select
                      value={formData.courseId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, courseId: value })
                      }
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
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="generalSubject">Sujet Général</Label>
                    <Input
                      id="generalSubject"
                      name="generalSubject"
                      value={formData.generalSubject}
                      onChange={handleInputChange}
                      placeholder="Thème principal de la leçon"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Temps (minutes) *</Label>
                    <Input
                      id="duration"
                      name="duration"
                      type="number"
                      value={formData.duration}
                      onChange={handleInputChange}
                      required
                      min="1"
                      max="300"
                    />
                  </div>
                </div>

                {/* Résultats */}
                <div className="border rounded-lg p-4 bg-blue-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Résultats d'Apprentissage
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="generalOutcome">Résultat général (RAG)</Label>
                      <Textarea
                        id="generalOutcome"
                        name="generalOutcome"
                        value={formData.generalOutcome}
                        onChange={handleInputChange}
                        placeholder="Résultat d'apprentissage général du programme"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="specificOutcome">Résultat spécifique (RAS)</Label>
                      <Textarea
                        id="specificOutcome"
                        name="specificOutcome"
                        value={formData.specificOutcome}
                        onChange={handleInputChange}
                        placeholder="Résultat d'apprentissage spécifique"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lessonObjective">Objectif de la leçon *</Label>
                      <Textarea
                        id="lessonObjective"
                        name="lessonObjective"
                        value={formData.lessonObjective}
                        onChange={handleInputChange}
                        required
                        placeholder="Que voulez-vous que les élèves apprennent, sachent, fassent?"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Matériels et Ressources */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Matériels et Ressources
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Matériels</Label>
                      <p className="text-sm text-gray-600 mb-2">
                        Qu'utiliserez-vous? Qu'utiliseront les élèves?
                      </p>
                      {formData.materials.map((material, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={material}
                            onChange={(e) =>
                              handleArrayChange(index, e.target.value, "materials")
                            }
                            placeholder={`Matériel ${index + 1}`}
                          />
                          {formData.materials.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem(index, "materials")}
                            >
                              Retirer
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("materials")}
                      >
                        Ajouter du Matériel
                      </Button>
                    </div>

                    <div>
                      <Label>Ressources</Label>
                      {formData.resources.map((resource, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={resource}
                            onChange={(e) =>
                              handleArrayChange(index, e.target.value, "resources")
                            }
                            placeholder={`Ressource ${index + 1}`}
                          />
                          {formData.resources.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem(index, "resources")}
                            >
                              Retirer
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => addArrayItem("resources")}
                      >
                        Ajouter une Ressource
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Différenciation nécessaire - NEW */}
                <div className="border rounded-lg p-4 bg-purple-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Différenciation nécessaire
                  </h3>
                  <Textarea
                    id="differentiation"
                    name="differentiation"
                    value={formData.differentiation}
                    onChange={handleInputChange}
                    placeholder="Quelles adaptations ou modifications sont nécessaires pour différents élèves?"
                    rows={4}
                  />
                </div>

                {/* Introduction */}
                <div className="border rounded-lg p-4 bg-green-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Introduction
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="hook">Crochet</Label>
                      <Textarea
                        id="hook"
                        name="hook"
                        value={formData.hook}
                        onChange={handleInputChange}
                        placeholder="Comment allez-vous capter l'attention des élèves?"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="priorKnowledge">Connaissances préalables/Révision</Label>
                      <Textarea
                        id="priorKnowledge"
                        name="priorKnowledge"
                        value={formData.priorKnowledge}
                        onChange={handleInputChange}
                        placeholder="Quelles connaissances préalables les élèves doivent-ils avoir?"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Activités pédagogiques */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Activités pédagogiques
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Inclure toutes les adaptations, modifications ou activités du PEI qui pourraient être nécessaires
                  </p>
                  <Textarea
                    id="teachingActivities"
                    name="teachingActivities"
                    value={formData.teachingActivities}
                    onChange={handleInputChange}
                    required
                    placeholder="Décrivez les activités d'enseignement et d'apprentissage..."
                    rows={6}
                  />
                </div>

                {/* Consolidation */}
                <div className="border rounded-lg p-4 bg-yellow-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Consolidation
                  </h3>
                  <Textarea
                    id="consolidation"
                    name="consolidation"
                    value={formData.consolidation}
                    onChange={handleInputChange}
                    placeholder="Comment allez-vous consolider l'apprentissage?"
                    rows={4}
                  />
                </div>

                {/* Évaluation */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Évaluation
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Comment saurez-vous si les élèves ont atteint le résultat?
                  </p>
                  <Textarea
                    id="assessment"
                    name="assessment"
                    value={formData.assessment}
                    onChange={handleInputChange}
                    required
                    placeholder="Méthodes d'évaluation..."
                    rows={4}
                  />
                </div>

                {/* Optional Sections - NEW */}
                <div className="border rounded-lg p-4 bg-orange-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Sections Additionnelles (Optionnel)
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="groupWork">Travail de groupe (Optionnel)</Label>
                      <Textarea
                        id="groupWork"
                        name="groupWork"
                        value={formData.groupWork}
                        onChange={handleInputChange}
                        placeholder="Décrivez les activités de travail de groupe..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="independentWork">Travail indépendant (Optionnel)</Label>
                      <Textarea
                        id="independentWork"
                        name="independentWork"
                        value={formData.independentWork}
                        onChange={handleInputChange}
                        placeholder="Décrivez les activités de travail indépendant..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="selLesson">SEL Lesson incorporation (Optionnel)</Label>
                      <Textarea
                        id="selLesson"
                        name="selLesson"
                        value={formData.selLesson}
                        onChange={handleInputChange}
                        placeholder="Comment intégrez-vous l'apprentissage socio-émotionnel?"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Notes et Réflexion */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="notes">Notes pour réflexion ultérieure</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Ménage/Rappels à soi-même"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="reflection">Réflexion</Label>
                    <Textarea
                      id="reflection"
                      name="reflection"
                      value={formData.reflection}
                      onChange={handleInputChange}
                      placeholder="Comment s'est déroulée la leçon?"
                      rows={3}
                    />
                  </div>
                </div>

                {/* NOUVEAU : Section Opportunités */}
                <div className="border rounded-lg p-4 bg-blue-50">
                  <h2 className="text-lg font-semibold mb-3 text-[#1877F2]">Opportunités</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="transdisciplinaryOpp">Opportunité transdisciplinaire</Label>
                      <Textarea
                        id="transdisciplinaryOpp"
                        name="transdisciplinaryOpp"
                        value={formData.transdisciplinaryOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.transdisciplinaryOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="socialEmotionalOpp">Opportunité socioémotionnelle</Label>
                      <Textarea
                        id="socialEmotionalOpp"
                        name="socialEmotionalOpp"
                        value={formData.socialEmotionalOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.socialEmotionalOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="playGamesOpp">Opportunité jeux</Label>
                      <Textarea
                        id="playGamesOpp"
                        name="playGamesOpp"
                        value={formData.playGamesOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.playGamesOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="outdoorsOpp">Opportunité plein air</Label>
                      <Textarea
                        id="outdoorsOpp"
                        name="outdoorsOpp"
                        value={formData.outdoorsOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.outdoorsOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="artsIntegrationOpp">Opportunité d'intégration des arts</Label>
                      <Textarea
                        id="artsIntegrationOpp"
                        name="artsIntegrationOpp"
                        value={formData.artsIntegrationOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.artsIntegrationOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="inquiryBasedOpp">Opportunité d'apprentissage par enquête</Label>
                      <Textarea
                        id="inquiryBasedOpp"
                        name="inquiryBasedOpp"
                        value={formData.inquiryBasedOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.inquiryBasedOpp)} / 200 mots</p>
                    </div>
                    <div>
                      <Label htmlFor="stemOpp">Opportunité STIM</Label>
                      <Textarea
                        id="stemOpp"
                        name="stemOpp"
                        value={formData.stemOpp}
                        onChange={handleInputChange}
                        placeholder="Jusqu'à 200 mots"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.stemOpp)} / 200 mots</p>
                    </div>
                  </div>
                </div>

              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  {editingLesson ? "Mettre à Jour le Plan" : "Créer le Plan"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {courses.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucun cours disponible
            </h3>
            <p className="text-gray-500 text-center mb-4">
              Vous devez ajouter au moins un cours avant de créer des plans de leçons
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => (window.location.href = "/fr/courses")}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter Votre Premier Cours
            </Button>
          </CardContent>
        </Card>
      ) : lessonPlans.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucun plan de leçon pour le moment
            </h3>
            <p className="text-gray-500 text-center mb-4">
              Commencez par créer votre premier plan de leçon avec le modèle de votre professeur
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsDialogOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Créer Votre Premier Plan de Leçon
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {lessonPlans.map((lesson: any) => (
            <Card key={lesson.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <FileText className="mr-2 h-5 w-5 text-[#1877F2]" />
                    {lesson.lessonObjective?.substring(0, 50) || "Plan de leçon"}
                  </span>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(lesson)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(lesson.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>{lesson.courseName}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-500">
                    <Calendar className="mr-1 h-4 w-4" />
                    <span>{new Date(lesson.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="flex items-center text-gray-500">
                    <Clock className="mr-1 h-4 w-4" />
                    <span>{lesson.duration} minutes</span>
                  </div>
                  {lesson.generalSubject && (
                    <div className="flex items-center text-gray-500">
                      <BookOpen className="mr-1 h-4 w-4" />
                      <span>{lesson.generalSubject}</span>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="text-xs text-gray-500">
                Créé: {new Date(lesson.createdAt).toLocaleDateString('fr-FR')}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default LessonPlanningFr;