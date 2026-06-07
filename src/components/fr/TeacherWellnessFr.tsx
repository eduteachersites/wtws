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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  Heart,
  Target,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  Lightbulb,
  Coffee,
  Smile,
  Brain,
  Activity,
} from "lucide-react";

interface WellnessGoal {
  id: string;
  title: string;
  description: string;
  category: "professional" | "personal" | "health" | "learning";
  targetDate: string;
  status: "not-started" | "in-progress" | "completed";
  progress: number;
  createdAt: string;
  updatedAt: string;
}

interface WellnessResource {
  id: string;
  title: string;
  description: string;
  type: "article" | "book" | "video" | "course" | "tool";
  url?: string;
  category:
    | "stress-management"
    | "professional-development"
    | "work-life-balance"
    | "classroom-management"
    | "self-care";
  rating: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface DailyReflection {
  id: string;
  date: string;
  mood: number;
  energyLevel: number;
  stressLevel: number;
  highlights: string;
  challenges: string;
  gratitude: string;
  tomorrowFocus: string;
  createdAt: string;
  updatedAt: string;
}

const TeacherWellnessFr = () => {
  const [wellnessGoals, setWellnessGoals] = useLocalStorage<WellnessGoal[]>(
    "wtws-wellness-goals",
    [],
  );
  const [wellnessResources, setWellnessResources] = useLocalStorage<
    WellnessResource[]
  >("wtws-wellness-resources", []);
  const [dailyReflections, setDailyReflections] = useLocalStorage<
    DailyReflection[]
  >("wtws-daily-reflections", []);

  const [isGoalDialogOpen, setIsGoalDialogOpen] = useState(false);
  const [isResourceDialogOpen, setIsResourceDialogOpen] = useState(false);
  const [isReflectionDialogOpen, setIsReflectionDialogOpen] = useState(false);

  const [editingGoal, setEditingGoal] = useState<WellnessGoal | null>(null);
  const [editingResource, setEditingResource] =
    useState<WellnessResource | null>(null);
  const [editingReflection, setEditingReflection] =
    useState<DailyReflection | null>(null);

  const [goalFormData, setGoalFormData] = useState({
    title: "",
    description: "",
    category: "professional" as const,
    targetDate: "",
    status: "not-started" as const,
    progress: 0,
  });

  const [resourceFormData, setResourceFormData] = useState({
    title: "",
    description: "",
    type: "article" as const,
    url: "",
    category: "stress-management" as const,
    rating: 5,
    notes: "",
  });

  const [reflectionFormData, setReflectionFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    mood: 3,
    energyLevel: 3,
    stressLevel: 3,
    highlights: "",
    challenges: "",
    gratitude: "",
    tomorrowFocus: "",
  });

  const motivationalQuotes = [
    "L'enseignement est la profession qui crée toutes les autres professions.",
    "Un enseignant affecte l'éternité; il ne peut jamais dire où son influence s'arrête.",
    "L'art d'enseigner est l'art d'aider à découvrir.",
    "L'enseignement n'est pas un art perdu, mais le respect pour celui-ci est une tradition perdue.",
    "Les bons enseignants savent comment faire ressortir le meilleur des élèves.",
    "L'enseignement est un travail du cœur.",
    "Les meilleurs enseignants sont ceux qui vous montrent où regarder mais ne vous disent pas quoi voir.",
    "Apprendre aux enfants à compter c'est bien, mais leur apprendre ce qui compte c'est mieux.",
  ];

  const todaysQuote =
    motivationalQuotes[new Date().getDate() % motivationalQuotes.length];

  const resetGoalForm = () => {
    setGoalFormData({
      title: "",
      description: "",
      category: "professional",
      targetDate: "",
      status: "not-started",
      progress: 0,
    });
    setEditingGoal(null);
  };

  const resetResourceForm = () => {
    setResourceFormData({
      title: "",
      description: "",
      type: "article",
      url: "",
      category: "stress-management",
      rating: 5,
      notes: "",
    });
    setEditingResource(null);
  };

  const resetReflectionForm = () => {
    setReflectionFormData({
      date: new Date().toISOString().split("T")[0],
      mood: 3,
      energyLevel: 3,
      stressLevel: 3,
      highlights: "",
      challenges: "",
      gratitude: "",
      tomorrowFocus: "",
    });
    setEditingReflection(null);
  };

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingGoal) {
      const updatedGoal: WellnessGoal = {
        ...editingGoal,
        ...goalFormData,
        updatedAt: new Date().toISOString(),
      };
      setWellnessGoals(
        wellnessGoals.map((goal) =>
          goal.id === editingGoal.id ? updatedGoal : goal,
        ),
      );
    } else {
      const newGoal: WellnessGoal = {
        id: Date.now().toString(),
        ...goalFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setWellnessGoals([...wellnessGoals, newGoal]);
    }

    resetGoalForm();
    setIsGoalDialogOpen(false);
  };

  const handleResourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingResource) {
      const updatedResource: WellnessResource = {
        ...editingResource,
        ...resourceFormData,
        updatedAt: new Date().toISOString(),
      };
      setWellnessResources(
        wellnessResources.map((resource) =>
          resource.id === editingResource.id ? updatedResource : resource,
        ),
      );
    } else {
      const newResource: WellnessResource = {
        id: Date.now().toString(),
        ...resourceFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setWellnessResources([...wellnessResources, newResource]);
    }

    resetResourceForm();
    setIsResourceDialogOpen(false);
  };

  const handleReflectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const existingReflection = dailyReflections.find(
      (r) => r.date === reflectionFormData.date,
    );

    if (existingReflection && !editingReflection) {
      alert(
        "Une réflexion pour cette date existe déjà. Veuillez modifier celle existante ou choisir une autre date.",
      );
      return;
    }

    if (editingReflection) {
      const updatedReflection: DailyReflection = {
        ...editingReflection,
        ...reflectionFormData,
        updatedAt: new Date().toISOString(),
      };
      setDailyReflections(
        dailyReflections.map((reflection) =>
          reflection.id === editingReflection.id
            ? updatedReflection
            : reflection,
        ),
      );
    } else {
      const newReflection: DailyReflection = {
        id: Date.now().toString(),
        ...reflectionFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setDailyReflections([...dailyReflections, newReflection]);
    }

    resetReflectionForm();
    setIsReflectionDialogOpen(false);
  };

  const handleEditGoal = (goal: WellnessGoal) => {
    setEditingGoal(goal);
    setGoalFormData({
      title: goal.title,
      description: goal.description,
      category: goal.category,
      targetDate: goal.targetDate,
      status: goal.status,
      progress: goal.progress,
    });
    setIsGoalDialogOpen(true);
  };

  const handleEditResource = (resource: WellnessResource) => {
    setEditingResource(resource);
    setResourceFormData({
      title: resource.title,
      description: resource.description,
      type: resource.type,
      url: resource.url || "",
      category: resource.category,
      rating: resource.rating,
      notes: resource.notes || "",
    });
    setIsResourceDialogOpen(true);
  };

  const handleEditReflection = (reflection: DailyReflection) => {
    setEditingReflection(reflection);
    setReflectionFormData({
      date: reflection.date,
      mood: reflection.mood,
      energyLevel: reflection.energyLevel,
      stressLevel: reflection.stressLevel,
      highlights: reflection.highlights,
      challenges: reflection.challenges,
      gratitude: reflection.gratitude,
      tomorrowFocus: reflection.tomorrowFocus,
    });
    setIsReflectionDialogOpen(true);
  };

  const handleDeleteGoal = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet objectif?")) {
      setWellnessGoals(wellnessGoals.filter((goal) => goal.id !== id));
    }
  };

  const handleDeleteResource = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette ressource?")) {
      setWellnessResources(
        wellnessResources.filter((resource) => resource.id !== id),
      );
    }
  };

  const handleDeleteReflection = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette réflexion?")) {
      setDailyReflections(
        dailyReflections.filter((reflection) => reflection.id !== id),
      );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-green-600";
      case "in-progress":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "professional":
        return <Award className="h-4 w-4" />;
      case "personal":
        return <Heart className="h-4 w-4" />;
      case "health":
        return <Activity className="h-4 w-4" />;
      case "learning":
        return <Brain className="h-4 w-4" />;
      default:
        return <Target className="h-4 w-4" />;
    }
  };

  const getMoodEmoji = (mood: number) => {
    const emojis = ["😢", "😕", "😐", "😊", "😄"];
    return emojis[mood - 1] || "😐";
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
          Tableau de Bord du Bien-être des Enseignants
        </h1>
        <p className="text-gray-600">
          Prenez soin de vous pour pouvoir prendre soin de vos élèves
        </p>
      </div>

      {/* Daily Motivation */}
      <Card className="mb-8 bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-l-[#1877F2]">
        <CardContent className="p-6">
          <div className="flex items-center mb-3">
            <Lightbulb className="h-6 w-6 text-[#1877F2] mr-2" />
            <h3 className="text-lg font-semibold text-gray-800">
              Citation du Jour
            </h3>
          </div>
          <p className="text-gray-700 italic text-lg">
            &quot;{todaysQuote}&quot;
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="goals" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="goals">Objectifs de Bien-être</TabsTrigger>
          <TabsTrigger value="resources">Ressources</TabsTrigger>
          <TabsTrigger value="reflections">Réflexions Quotidiennes</TabsTrigger>
          <TabsTrigger value="dashboard">Aperçu</TabsTrigger>
        </TabsList>

        <TabsContent value="goals" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Objectifs de Bien-être
            </h2>
            <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetGoalForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter un Objectif
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingGoal
                      ? "Modifier l'Objectif de Bien-être"
                      : "Ajouter un Nouvel Objectif de Bien-être"}
                  </DialogTitle>
                  <DialogDescription>
                    Définissez des objectifs de développement personnel et professionnel
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleGoalSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="goalTitle">Titre de l'Objectif *</Label>
                      <Input
                        id="goalTitle"
                        value={goalFormData.title}
                        onChange={(e) =>
                          setGoalFormData({
                            ...goalFormData,
                            title: e.target.value,
                          })
                        }
                        required
                        placeholder="Améliorer l'équilibre travail-vie personnelle"
                      />
                    </div>
                    <div>
                      <Label htmlFor="goalDescription">Description *</Label>
                      <Textarea
                        id="goalDescription"
                        value={goalFormData.description}
                        onChange={(e) =>
                          setGoalFormData({
                            ...goalFormData,
                            description: e.target.value,
                          })
                        }
                        required
                        placeholder="Décrivez votre objectif et comment vous prévoyez l'atteindre..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="goalCategory">Catégorie *</Label>
                        <Select
                          value={goalFormData.category}
                          onValueChange={(value: any) =>
                            setGoalFormData({
                              ...goalFormData,
                              category: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="professional">
                              Développement Professionnel
                            </SelectItem>
                            <SelectItem value="personal">
                              Croissance Personnelle
                            </SelectItem>
                            <SelectItem value="health">
                              Santé et Bien-être
                            </SelectItem>
                            <SelectItem value="learning">
                              Apprentissage et Compétences
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="goalTargetDate">Date Cible *</Label>
                        <Input
                          id="goalTargetDate"
                          type="date"
                          value={goalFormData.targetDate}
                          onChange={(e) =>
                            setGoalFormData({
                              ...goalFormData,
                              targetDate: e.target.value,
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="goalStatus">Statut</Label>
                        <Select
                          value={goalFormData.status}
                          onValueChange={(value: any) =>
                            setGoalFormData({ ...goalFormData, status: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="not-started">
                              Pas Commencé
                            </SelectItem>
                            <SelectItem value="in-progress">
                              En Cours
                            </SelectItem>
                            <SelectItem value="completed">Terminé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="goalProgress">Progrès (%) *</Label>
                        <Input
                          id="goalProgress"
                          type="number"
                          min="0"
                          max="100"
                          value={goalFormData.progress}
                          onChange={(e) =>
                            setGoalFormData({
                              ...goalFormData,
                              progress: parseInt(e.target.value) || 0,
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsGoalDialogOpen(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingGoal ? "Mettre à Jour" : "Ajouter"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {wellnessGoals.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Target className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun objectif de bien-être pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Commencez votre parcours de bien-être en définissant votre premier objectif
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsGoalDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Définir Votre Premier Objectif
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {wellnessGoals.map((goal) => (
                <Card
                  key={goal.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        {getCategoryIcon(goal.category)}
                        <span className="ml-2">{goal.title}</span>
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditGoal(goal)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteGoal(goal.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription className={getStatusColor(goal.status)}>
                      {goal.status === "completed" ? "TERMINÉ" : goal.status === "in-progress" ? "EN COURS" : "PAS COMMENCÉ"} •{" "}
                      {goal.progress}% Complété
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">
                      {goal.description}
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-[#42B72A] h-2 rounded-full transition-all duration-300"
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="mr-1 h-4 w-4" />
                      Cible: {new Date(goal.targetDate).toLocaleDateString('fr-FR')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Ressources de Bien-être
            </h2>
            <Dialog
              open={isResourceDialogOpen}
              onOpenChange={setIsResourceDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetResourceForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter une Ressource
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingResource ? "Modifier la Ressource" : "Ajouter une Nouvelle Ressource"}
                  </DialogTitle>
                  <DialogDescription>
                    Enregistrez des ressources utiles pour votre parcours de bien-être
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleResourceSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="resourceTitle">Titre de la Ressource *</Label>
                      <Input
                        id="resourceTitle"
                        value={resourceFormData.title}
                        onChange={(e) =>
                          setResourceFormData({
                            ...resourceFormData,
                            title: e.target.value,
                          })
                        }
                        required
                        placeholder="Pleine Conscience pour Enseignants"
                      />
                    </div>
                    <div>
                      <Label htmlFor="resourceDescription">Description *</Label>
                      <Textarea
                        id="resourceDescription"
                        value={resourceFormData.description}
                        onChange={(e) =>
                          setResourceFormData({
                            ...resourceFormData,
                            description: e.target.value,
                          })
                        }
                        required
                        placeholder="Brève description de la ressource..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="resourceType">Type *</Label>
                        <Select
                          value={resourceFormData.type}
                          onValueChange={(value: any) =>
                            setResourceFormData({
                              ...resourceFormData,
                              type: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="article">Article</SelectItem>
                            <SelectItem value="book">Livre</SelectItem>
                            <SelectItem value="video">Vidéo</SelectItem>
                            <SelectItem value="course">Cours</SelectItem>
                            <SelectItem value="tool">Outil/App</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="resourceCategory">Catégorie *</Label>
                        <Select
                          value={resourceFormData.category}
                          onValueChange={(value: any) =>
                            setResourceFormData({
                              ...resourceFormData,
                              category: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="stress-management">
                              Gestion du Stress
                            </SelectItem>
                            <SelectItem value="professional-development">
                              Développement Professionnel
                            </SelectItem>
                            <SelectItem value="work-life-balance">
                              Équilibre Travail-Vie
                            </SelectItem>
                            <SelectItem value="classroom-management">
                              Gestion de Classe
                            </SelectItem>
                            <SelectItem value="self-care">Soins Personnels</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="resourceUrl">URL (optionnel)</Label>
                      <Input
                        id="resourceUrl"
                        type="url"
                        value={resourceFormData.url}
                        onChange={(e) =>
                          setResourceFormData({
                            ...resourceFormData,
                            url: e.target.value,
                          })
                        }
                        placeholder="https://exemple.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="resourceRating">Note (1-5) *</Label>
                      <Select
                        value={resourceFormData.rating.toString()}
                        onValueChange={(value) =>
                          setResourceFormData({
                            ...resourceFormData,
                            rating: parseInt(value),
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">⭐ (1)</SelectItem>
                          <SelectItem value="2">⭐⭐ (2)</SelectItem>
                          <SelectItem value="3">⭐⭐⭐ (3)</SelectItem>
                          <SelectItem value="4">⭐⭐⭐⭐ (4)</SelectItem>
                          <SelectItem value="5">⭐⭐⭐⭐⭐ (5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="resourceNotes">Notes</Label>
                      <Textarea
                        id="resourceNotes"
                        value={resourceFormData.notes}
                        onChange={(e) =>
                          setResourceFormData({
                            ...resourceFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Notes personnelles sur cette ressource..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsResourceDialogOpen(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingResource ? "Mettre à Jour" : "Ajouter"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {wellnessResources.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucune ressource pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Construisez votre bibliothèque de ressources de bien-être
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsResourceDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter Votre Première Ressource
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {wellnessResources.map((resource) => (
                <Card
                  key={resource.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <BookOpen className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {resource.title}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditResource(resource)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteResource(resource.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {resource.type === 'article' ? 'Article' : 
                       resource.type === 'book' ? 'Livre' :
                       resource.type === 'video' ? 'Vidéo' :
                       resource.type === 'course' ? 'Cours' : 'Outil'} •{" "}
                      {resource.category === 'stress-management' ? 'Gestion du Stress' :
                       resource.category === 'professional-development' ? 'Développement Professionnel' :
                       resource.category === 'work-life-balance' ? 'Équilibre Travail-Vie' :
                       resource.category === 'classroom-management' ? 'Gestion de Classe' : 'Soins Personnels'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">
                      {resource.description}
                    </p>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Note:</span>
                      <span>{"⭐".repeat(resource.rating)}</span>
                    </div>
                    {resource.url && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        Voir la Ressource →
                      </a>
                    )}
                    {resource.notes && (
                      <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                        {resource.notes}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="reflections" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Réflexions Quotidiennes
            </h2>
            <Dialog
              open={isReflectionDialogOpen}
              onOpenChange={setIsReflectionDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetReflectionForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter une Réflexion
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingReflection
                      ? "Modifier la Réflexion Quotidienne"
                      : "Ajouter une Réflexion Quotidienne"}
                  </DialogTitle>
                  <DialogDescription>
                    Réfléchissez sur votre journée et suivez votre bien-être
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleReflectionSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="reflectionDate">Date *</Label>
                      <Input
                        id="reflectionDate"
                        type="date"
                        value={reflectionFormData.date}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            date: e.target.value,
                          })
                        }
                        required
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="mood">Humeur (1-5) *</Label>
                        <Select
                          value={reflectionFormData.mood.toString()}
                          onValueChange={(value) =>
                            setReflectionFormData({
                              ...reflectionFormData,
                              mood: parseInt(value),
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">😢 Très Bas</SelectItem>
                            <SelectItem value="2">😕 Bas</SelectItem>
                            <SelectItem value="3">😐 Neutre</SelectItem>
                            <SelectItem value="4">😊 Bien</SelectItem>
                            <SelectItem value="5">😄 Excellent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="energy">Niveau d'Énergie (1-5) *</Label>
                        <Select
                          value={reflectionFormData.energyLevel.toString()}
                          onValueChange={(value) =>
                            setReflectionFormData({
                              ...reflectionFormData,
                              energyLevel: parseInt(value),
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Très Bas</SelectItem>
                            <SelectItem value="2">Bas</SelectItem>
                            <SelectItem value="3">Modéré</SelectItem>
                            <SelectItem value="4">Élevé</SelectItem>
                            <SelectItem value="5">Très Élevé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="stress">Niveau de Stress (1-5) *</Label>
                        <Select
                          value={reflectionFormData.stressLevel.toString()}
                          onValueChange={(value) =>
                            setReflectionFormData({
                              ...reflectionFormData,
                              stressLevel: parseInt(value),
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Très Bas</SelectItem>
                            <SelectItem value="2">Bas</SelectItem>
                            <SelectItem value="3">Modéré</SelectItem>
                            <SelectItem value="4">Élevé</SelectItem>
                            <SelectItem value="5">Très Élevé</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="highlights">Points Forts d'Aujourd'hui *</Label>
                      <Textarea
                        id="highlights"
                        value={reflectionFormData.highlights}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            highlights: e.target.value,
                          })
                        }
                        required
                        placeholder="Qu'est-ce qui s'est bien passé aujourd'hui? De quoi êtes-vous fier?"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="challenges">Défis Rencontrés</Label>
                      <Textarea
                        id="challenges"
                        value={reflectionFormData.challenges}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            challenges: e.target.value,
                          })
                        }
                        placeholder="Quels défis avez-vous rencontrés? Comment les avez-vous gérés?"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="gratitude">Gratitude *</Label>
                      <Textarea
                        id="gratitude"
                        value={reflectionFormData.gratitude}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            gratitude: e.target.value,
                          })
                        }
                        required
                        placeholder="Pour quoi êtes-vous reconnaissant aujourd'hui?"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tomorrowFocus">Focus de Demain</Label>
                      <Textarea
                        id="tomorrowFocus"
                        value={reflectionFormData.tomorrowFocus}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            tomorrowFocus: e.target.value,
                          })
                        }
                        placeholder="Sur quoi voulez-vous vous concentrer demain?"
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsReflectionDialogOpen(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingReflection
                        ? "Mettre à Jour"
                        : "Enregistrer"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {dailyReflections.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Coffee className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucune réflexion pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Commencez votre parcours de pleine conscience avec des réflexions quotidiennes
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsReflectionDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter Votre Première Réflexion
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dailyReflections
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime(),
                )
                .map((reflection) => (
                  <Card
                    key={reflection.id}
                    className="hover:shadow-md transition-shadow"
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center">
                          <span className="text-2xl mr-2">
                            {getMoodEmoji(reflection.mood)}
                          </span>
                          {new Date(reflection.date).toLocaleDateString('fr-FR')}
                        </span>
                        <div className="flex space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditReflection(reflection)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              handleDeleteReflection(reflection.id)
                            }
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardTitle>
                      <CardDescription>
                        Humeur: {reflection.mood}/5 • Énergie:{" "}
                        {reflection.energyLevel}/5 • Stress:{" "}
                        {reflection.stressLevel}/5
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-medium text-green-600">
                            Points Forts:
                          </span>
                          <p className="text-gray-600 mt-1">
                            {reflection.highlights}
                          </p>
                        </div>
                        {reflection.challenges && (
                          <div>
                            <span className="font-medium text-orange-600">
                              Défis:
                            </span>
                            <p className="text-gray-600 mt-1">
                              {reflection.challenges}
                            </p>
                          </div>
                        )}
                        <div>
                          <span className="font-medium text-blue-600">
                            Gratitude:
                          </span>
                          <p className="text-gray-600 mt-1">
                            {reflection.gratitude}
                          </p>
                        </div>
                        {reflection.tomorrowFocus && (
                          <div>
                            <span className="font-medium text-purple-600">
                              Focus de Demain:
                            </span>
                            <p className="text-gray-600 mt-1">
                              {reflection.tomorrowFocus}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="dashboard" className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Aperçu du Bien-être
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <Target className="mr-2 h-5 w-5 text-blue-600" />
                  Objectifs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{wellnessGoals.length}</p>
                <p className="text-sm text-gray-500">
                  {wellnessGoals.filter((g) => g.status === "completed").length}{" "}
                  terminés
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <BookOpen className="mr-2 h-5 w-5 text-blue-600" />
                  Ressources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{wellnessResources.length}</p>
                <p className="text-sm text-gray-500">
                  Note moy.:{" "}
                  {wellnessResources.length > 0
                    ? (
                        wellnessResources.reduce(
                          (sum, r) => sum + r.rating,
                          0,
                        ) / wellnessResources.length
                      ).toFixed(1)
                    : "N/A"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <Coffee className="mr-2 h-5 w-5 text-blue-600" />
                  Réflexions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{dailyReflections.length}</p>
                <p className="text-sm text-gray-500">
                  {dailyReflections.length > 0
                    ? `Dernière: ${new Date(Math.max(...dailyReflections.map((r) => new Date(r.date).getTime()))).toLocaleDateString('fr-FR')}`
                    : "Aucune"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                  Humeur Moy.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">
                  {dailyReflections.length > 0
                    ? (
                        dailyReflections.reduce((sum, r) => sum + r.mood, 0) /
                        dailyReflections.length
                      ).toFixed(1)
                    : "N/A"}
                </p>
                <p className="text-sm text-gray-500">
                  {dailyReflections.length > 0
                    ? getMoodEmoji(
                        Math.round(
                          dailyReflections.reduce((sum, r) => sum + r.mood, 0) /
                            dailyReflections.length,
                        ),
                      )
                    : "😐"}
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherWellnessFr;