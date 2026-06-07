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
  mood: number; // 1-5 scale
  energyLevel: number; // 1-5 scale
  stressLevel: number; // 1-5 scale
  highlights: string;
  challenges: string;
  gratitude: string;
  tomorrowFocus: string;
  createdAt: string;
  updatedAt: string;
}

const TeacherWellness = () => {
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
    "Teaching is the profession that creates all other professions.",
    "A teacher affects eternity; they can never tell where their influence stops.",
    "The art of teaching is the art of assisting discovery.",
    "Teaching is not a lost art, but the regard for it is a lost tradition.",
    "Good teachers know how to bring out the best in students.",
    "Teaching is a work of heart.",
    "The best teachers are those who show you where to look but don't tell you what to see.",
    "Teaching kids to count is fine, but teaching them what counts is best.",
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

    // Check if reflection for this date already exists
    const existingReflection = dailyReflections.find(
      (r) => r.date === reflectionFormData.date,
    );

    if (existingReflection && !editingReflection) {
      alert(
        "A reflection for this date already exists. Please edit the existing one or choose a different date.",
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
    if (confirm("Are you sure you want to delete this goal?")) {
      setWellnessGoals(wellnessGoals.filter((goal) => goal.id !== id));
    }
  };

  const handleDeleteResource = (id: string) => {
    if (confirm("Are you sure you want to delete this resource?")) {
      setWellnessResources(
        wellnessResources.filter((resource) => resource.id !== id),
      );
    }
  };

  const handleDeleteReflection = (id: string) => {
    if (confirm("Are you sure you want to delete this reflection?")) {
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
          Teacher Wellness Dashboard
        </h1>
        <p className="text-gray-600">
          Take care of yourself so you can take care of your students
        </p>
      </div>

      {/* Daily Motivation */}
      <Card className="mb-8 bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-l-[#1877F2]">
        <CardContent className="p-6">
          <div className="flex items-center mb-3">
            <Lightbulb className="h-6 w-6 text-[#1877F2] mr-2" />
            <h3 className="text-lg font-semibold text-gray-800">
              Daily Inspiration
            </h3>
          </div>
          <p className="text-gray-700 italic text-lg">
            &quot;{todaysQuote}&quot;
          </p>
        </CardContent>
      </Card>

      <Tabs defaultValue="goals" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="goals">Wellness Goals</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="reflections">Daily Reflections</TabsTrigger>
          <TabsTrigger value="dashboard">Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="goals" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Wellness Goals
            </h2>
            <Dialog open={isGoalDialogOpen} onOpenChange={setIsGoalDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetGoalForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Goal
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingGoal
                      ? "Edit Wellness Goal"
                      : "Add New Wellness Goal"}
                  </DialogTitle>
                  <DialogDescription>
                    Set personal and professional development goals
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleGoalSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="goalTitle">Goal Title *</Label>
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
                        placeholder="Improve work-life balance"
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
                        placeholder="Describe your goal and how you plan to achieve it..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="goalCategory">Category *</Label>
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
                              Professional Development
                            </SelectItem>
                            <SelectItem value="personal">
                              Personal Growth
                            </SelectItem>
                            <SelectItem value="health">
                              Health & Wellness
                            </SelectItem>
                            <SelectItem value="learning">
                              Learning & Skills
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="goalTargetDate">Target Date *</Label>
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
                        <Label htmlFor="goalStatus">Status</Label>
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
                              Not Started
                            </SelectItem>
                            <SelectItem value="in-progress">
                              In Progress
                            </SelectItem>
                            <SelectItem value="completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="goalProgress">Progress (%) *</Label>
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
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingGoal ? "Update Goal" : "Add Goal"}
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
                  No wellness goals yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start your wellness journey by setting your first goal
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsGoalDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Set Your First Goal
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
                      {goal.status.replace("-", " ").toUpperCase()} •{" "}
                      {goal.progress}% Complete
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
                      Target: {new Date(goal.targetDate).toLocaleDateString()}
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
              Wellness Resources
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
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingResource ? "Edit Resource" : "Add New Resource"}
                  </DialogTitle>
                  <DialogDescription>
                    Save helpful resources for your wellness journey
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleResourceSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="resourceTitle">Resource Title *</Label>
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
                        placeholder="Mindfulness for Teachers"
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
                        placeholder="Brief description of the resource..."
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
                            <SelectItem value="book">Book</SelectItem>
                            <SelectItem value="video">Video</SelectItem>
                            <SelectItem value="course">Course</SelectItem>
                            <SelectItem value="tool">Tool/App</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="resourceCategory">Category *</Label>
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
                              Stress Management
                            </SelectItem>
                            <SelectItem value="professional-development">
                              Professional Development
                            </SelectItem>
                            <SelectItem value="work-life-balance">
                              Work-Life Balance
                            </SelectItem>
                            <SelectItem value="classroom-management">
                              Classroom Management
                            </SelectItem>
                            <SelectItem value="self-care">Self-Care</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="resourceUrl">URL (optional)</Label>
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
                        placeholder="https://example.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="resourceRating">Rating (1-5) *</Label>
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
                        placeholder="Personal notes about this resource..."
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
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingResource ? "Update Resource" : "Add Resource"}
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
                  No resources yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Build your wellness resource library
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsResourceDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Resource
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
                      {resource.type.toUpperCase()} •{" "}
                      {resource.category.replace("-", " ")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">
                      {resource.description}
                    </p>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Rating:</span>
                      <span>{"⭐".repeat(resource.rating)}</span>
                    </div>
                    {resource.url && (
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View Resource →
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
              Daily Reflections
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
                  Add Reflection
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingReflection
                      ? "Edit Daily Reflection"
                      : "Add Daily Reflection"}
                  </DialogTitle>
                  <DialogDescription>
                    Reflect on your day and track your wellbeing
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
                        <Label htmlFor="mood">Mood (1-5) *</Label>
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
                            <SelectItem value="1">😢 Very Low</SelectItem>
                            <SelectItem value="2">😕 Low</SelectItem>
                            <SelectItem value="3">😐 Neutral</SelectItem>
                            <SelectItem value="4">😊 Good</SelectItem>
                            <SelectItem value="5">😄 Excellent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="energy">Energy Level (1-5) *</Label>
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
                            <SelectItem value="1">Very Low</SelectItem>
                            <SelectItem value="2">Low</SelectItem>
                            <SelectItem value="3">Moderate</SelectItem>
                            <SelectItem value="4">High</SelectItem>
                            <SelectItem value="5">Very High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="stress">Stress Level (1-5) *</Label>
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
                            <SelectItem value="1">Very Low</SelectItem>
                            <SelectItem value="2">Low</SelectItem>
                            <SelectItem value="3">Moderate</SelectItem>
                            <SelectItem value="4">High</SelectItem>
                            <SelectItem value="5">Very High</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="highlights">Today's Highlights *</Label>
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
                        placeholder="What went well today? What are you proud of?"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="challenges">Challenges Faced</Label>
                      <Textarea
                        id="challenges"
                        value={reflectionFormData.challenges}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            challenges: e.target.value,
                          })
                        }
                        placeholder="What challenges did you face? How did you handle them?"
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
                        placeholder="What are you grateful for today?"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="tomorrowFocus">Tomorrow's Focus</Label>
                      <Textarea
                        id="tomorrowFocus"
                        value={reflectionFormData.tomorrowFocus}
                        onChange={(e) =>
                          setReflectionFormData({
                            ...reflectionFormData,
                            tomorrowFocus: e.target.value,
                          })
                        }
                        placeholder="What do you want to focus on tomorrow?"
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
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingReflection
                        ? "Update Reflection"
                        : "Save Reflection"}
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
                  No reflections yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start your mindfulness journey with daily reflections
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsReflectionDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Reflection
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
                          {new Date(reflection.date).toLocaleDateString()}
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
                        Mood: {reflection.mood}/5 • Energy:{" "}
                        {reflection.energyLevel}/5 • Stress:{" "}
                        {reflection.stressLevel}/5
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-medium text-green-600">
                            Highlights:
                          </span>
                          <p className="text-gray-600 mt-1">
                            {reflection.highlights}
                          </p>
                        </div>
                        {reflection.challenges && (
                          <div>
                            <span className="font-medium text-orange-600">
                              Challenges:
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
                              Tomorrow's Focus:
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
            Wellness Overview
          </h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <Target className="mr-2 h-5 w-5 text-blue-600" />
                  Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{wellnessGoals.length}</p>
                <p className="text-sm text-gray-500">
                  {wellnessGoals.filter((g) => g.status === "completed").length}{" "}
                  completed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <BookOpen className="mr-2 h-5 w-5 text-blue-600" />
                  Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{wellnessResources.length}</p>
                <p className="text-sm text-gray-500">
                  Avg rating:{" "}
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
                  Reflections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{dailyReflections.length}</p>
                <p className="text-sm text-gray-500">
                  {dailyReflections.length > 0
                    ? `Last: ${new Date(Math.max(...dailyReflections.map((r) => new Date(r.date).getTime()))).toLocaleDateString()}`
                    : "None yet"}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-blue-600" />
                  Avg Mood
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

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Wellness Activity</CardTitle>
            </CardHeader>
            <CardContent>
              {wellnessGoals.length === 0 &&
              wellnessResources.length === 0 &&
              dailyReflections.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  Start your wellness journey by setting goals, adding
                  resources, or creating reflections.
                </p>
              ) : (
                <div className="space-y-4">
                  {wellnessGoals.slice(0, 3).map((goal) => (
                    <div key={goal.id} className="flex items-center space-x-3">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span className="text-sm">
                        Goal: <strong>{goal.title}</strong> ({goal.progress}%
                        complete)
                      </span>
                    </div>
                  ))}
                  {wellnessResources.slice(0, 2).map((resource) => (
                    <div
                      key={resource.id}
                      className="flex items-center space-x-3"
                    >
                      <BookOpen className="h-4 w-4 text-green-600" />
                      <span className="text-sm">
                        Resource: <strong>{resource.title}</strong> (
                        {"⭐".repeat(resource.rating)})
                      </span>
                    </div>
                  ))}
                  {dailyReflections.slice(0, 2).map((reflection) => (
                    <div
                      key={reflection.id}
                      className="flex items-center space-x-3"
                    >
                      <Coffee className="h-4 w-4 text-purple-600" />
                      <span className="text-sm">
                        Reflection:{" "}
                        <strong>
                          {new Date(reflection.date).toLocaleDateString()}
                        </strong>{" "}
                        {getMoodEmoji(reflection.mood)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherWellness;
