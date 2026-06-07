import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Course, School, Student } from "@/types";
import { useCourses, useSchools, useStudents } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  BookOpen,
  Calendar,
  Clock,
  Users,
  MapPin,
  UserPlus,
  X,
} from "lucide-react";

// Helpers to ensure FR display for common EN values
const translateSemester = (s: string) => {
  const map: Record<string, string> = {
    Fall: "Automne",
    Autumn: "Automne",
    Spring: "Printemps",
    Summer: "Été",
    Winter: "Hiver",
    "Full Year": "Année complète",
    "Year-long": "Année complète",
  };
  return map[s] ?? s;
};

const translateDay = (d: string) => {
  const map: Record<string, string> = {
    Monday: "Lundi",
    Mon: "Lun",
    Tuesday: "Mardi",
    Tue: "Mar",
    Wednesday: "Mercredi",
    Wed: "Mer",
    Thursday: "Jeudi",
    Thu: "Jeu",
    Friday: "Vendredi",
    Fri: "Ven",
    Saturday: "Samedi",
    Sat: "Sam",
    Sunday: "Dimanche",
    Sun: "Dim",
  };
  return map[d] ?? d;
};

// Translate common English grade labels to French display for courses/students
const translateGrade = (value: string = "") => {
  const s = (value || "").trim();
  if (!s) return s;
  const map: Record<string, string> = {
    Kindergarten: "Maternelle",
    "Pre-K": "Pré-maternelle",
    PreK: "Pré-maternelle",
    K: "Maternelle",
  };
  if (map[s]) return map[s];
  const m = s.match(/^(?:Grade\s*)?(\d{1,2})(?:st|nd|rd|th)?(?:\s*Grade)?$/i);
  if (m) {
    const n = parseInt(m[1], 10);
    return n === 1 ? "1ère année" : `${n}ème année`;
  }
  return s;
};

const CoursesFr = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useCourses();
  const [schools] = useSchools();
  const [students] = useStudents();
  const [showArchived, setShowArchived] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [selectedCourseForStudents, setSelectedCourseForStudents] =
    useState<Course | null>(null);
  const [isStudentEnrollmentOpen, setIsStudentEnrollmentOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    schoolId: "",
    subject: "",
    grade: "",
    semester: "",
    startDate: "",
    endDate: "",
    meetingDays: [] as string[],
    classTime: "",
    classroom: "",
    maxStudents: undefined as number | undefined,
    credits: undefined as number | undefined,
    notes: "",
  });

  const subjects = [
    "Mathématiques",
    "Français",
    "Sciences",
    "Histoire",
    "Géographie",
    "Physique",
    "Chimie",
    "Biologie",
    "Arts",
    "Musique",
    "Éducation Physique",
    "Langue Étrangère",
    "Informatique",
    "Santé",
    "Théâtre",
    "Psychologie",
    "Philosophie",
    "Espagnol",
    "Allemand",
    "Latin",
    "Éducation en plein air",
    "Études autochtones",
    "Apprentissage socio-émotionnel",
    "Commerce",
    "Sciences de l'environnement",
    "Technologies de l'information",
  ];

  const grades = [
    "Pré-maternelle",
    "Maternelle",
    "1ère année",
    "2ème année",
    "3ème année",
    "4ème année",
    "5ème année",
    "6ème année",
    "7ème année",
    "8ème année",
    "9ème année",
    "10ème année",
    "11ème année",
    "12ème année",
    "Université 1ère année",
    "Université 2ème année",
    "Université 3ème année",
    "Université 4ème année",
    "Études supérieures",
  ];

  const weekDays = [
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi",
    "Dimanche",
  ];

  const handleAddCourseClick = () => {
    if (schools.length === 0) {
      alert("Vous devez d'abord ajouter une école");
      return;
    }
    resetForm();
    setIsDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      schoolId: "",
      subject: "",
      grade: "",
      semester: "",
      startDate: "",
      endDate: "",
      meetingDays: [],
      classTime: "",
      classroom: "",
      maxStudents: undefined,
      credits: undefined,
      notes: "",
    });
    setEditingCourse(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.schoolId) {
      alert("Veuillez sélectionner une école");
      return;
    }

    const selectedSchool = schools.find(
      (school: School) => school.id === formData.schoolId,
    );
    
    if (!selectedSchool) {
      alert("École sélectionnée introuvable. Veuillez réessayer.");
      return;
    }

    if (formData.meetingDays.length === 0) {
      alert("Veuillez sélectionner au moins un jour de cours");
      return;
    }

    if (editingCourse) {
      const updatedCourse: Course = {
        ...editingCourse,
        ...formData,
        schoolName: selectedSchool.name,
        updatedAt: new Date().toISOString(),
      };
      setCourses(
        courses.map((course: Course) =>
          course.id === editingCourse.id ? updatedCourse : course,
        ),
      );
    } else {
      const newCourse: Course = {
        id: Date.now().toString(),
        ...formData,
        schoolName: selectedSchool.name,
        enrolledStudents: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCourses([...courses, newCourse]);
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setFormData({
      title: course.title,
      description: course.description,
      schoolId: course.schoolId,
      subject: course.subject,
      grade: course.grade,
      semester: course.semester,
      startDate: course.startDate,
      endDate: course.endDate,
      meetingDays: course.meetingDays,
      classTime: (course as any).classTime ?? (course as any).meetingTime ?? "",
      classroom: course.classroom ?? "",
      maxStudents: course.maxStudents ?? undefined,
      credits: course.credits ?? undefined,
      notes: course.notes || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce cours?")) {
      setCourses(courses.filter((course: Course) => course.id !== id));
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = e.target;
    if (type === "number") {
      setFormData({
        ...formData,
        [name]: value === "" ? undefined : Number(value),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleEnrollStudent = (courseId: string, studentId: string) => {
    setCourses(
      courses.map((course: Course) => {
        if (course.id === courseId) {
          const enrolledStudents = course.enrolledStudents || [];
          if (!enrolledStudents.includes(studentId)) {
            return {
              ...course,
              enrolledStudents: [...enrolledStudents, studentId],
              updatedAt: new Date().toISOString(),
            };
          }
        }
        return course;
      }),
    );
  };

  const handleUnenrollStudent = (courseId: string, studentId: string) => {
    setCourses(
      courses.map((course: Course) => {
        if (course.id === courseId) {
          const enrolledStudents = course.enrolledStudents || [];
          return {
            ...course,
            enrolledStudents: enrolledStudents.filter((id) => id !== studentId),
            updatedAt: new Date().toISOString(),
          };
        }
        return course;
      }),
    );
  };

  const getEnrolledStudents = (courseId: string) => {
    const course = courses.find((c: Course) => c.id === courseId);
    const enrolledStudentIds = course?.enrolledStudents || [];
    return students
      .filter((s: any) => s?.archived !== true)
      .filter((student: Student) => enrolledStudentIds.includes(student.id));
  };

  const getAvailableStudents = (courseId: string) => {
    const course = courses.find((c: Course) => c.id === courseId);
    const enrolledStudentIds = course?.enrolledStudents || [];
    return students.filter(
      (student: any) => student?.archived !== true && !enrolledStudentIds.includes(student.id),
    );
  };

  const toggleArchiveCourse = (id: string, archive: boolean) => {
    setCourses(
      courses.map((course: Course) =>
        course.id === id
          ? ({ ...course, archived: archive, updatedAt: new Date().toISOString() } as any)
          : course,
      ),
    );
  };

  const handleDayToggle = (day: string) => {
    setFormData({
      ...formData,
      meetingDays: formData.meetingDays.includes(day)
        ? formData.meetingDays.filter((d) => d !== day)
        : [...formData.meetingDays, day],
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
            Gestion des Cours
          </h1>
          <p className="text-gray-600">Gérez vos cours d'enseignement</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? "Cours actifs" : "Cours archivés"}
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={handleAddCourseClick}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter un Cours
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingCourse ? "Modifier le Cours" : "Ajouter un Nouveau Cours"}
                </DialogTitle>
                <DialogDescription>
                  {editingCourse
                    ? "Mettre à jour les informations du cours"
                    : "Entrez les détails du nouveau cours"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Titre du Cours *</Label>
                      <Input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        required
                        placeholder="Littérature Française 101"
                      />
                    </div>
                    <div>
                      <Label htmlFor="schoolId">École *</Label>
                      <Select
                        value={formData.schoolId}
                        onValueChange={(value) =>
                          setFormData({ ...formData, schoolId: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner une école" />
                        </SelectTrigger>
                        <SelectContent>
                          {schools.map((school: School) => (
                            <SelectItem key={school.id} value={school.id}>
                              {school.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      placeholder="Description et objectifs du cours..."
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="subject">Matière *</Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) =>
                          setFormData({ ...formData, subject: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner la matière" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((subject) => (
                            <SelectItem key={subject} value={subject}>
                              {subject}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="grade">Niveau *</Label>
                      <Select
                        value={formData.grade}
                        onValueChange={(value) =>
                          setFormData({ ...formData, grade: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner le niveau" />
                        </SelectTrigger>
                        <SelectContent>
                          {grades.map((grade) => (
                            <SelectItem key={grade} value={grade}>
                              {grade}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="semester">Semestre *</Label>
                      <Select
                        value={formData.semester}
                        onValueChange={(value) =>
                          setFormData({ ...formData, semester: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner le semestre" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Automne">Automne</SelectItem>
                          <SelectItem value="Printemps">Printemps</SelectItem>
                          <SelectItem value="Été">Été</SelectItem>
                          <SelectItem value="Hiver">Hiver</SelectItem>
                          <SelectItem value="Année complète">Année complète</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Date de Début *</Label>
                      <Input
                        id="startDate"
                        name="startDate"
                        type="date"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">Date de Fin *</Label>
                      <Input
                        id="endDate"
                        name="endDate"
                        type="date"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label>Jours de Cours *</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {weekDays.map((day) => (
                        <Button
                          key={day}
                          type="button"
                          variant={
                            formData.meetingDays.includes(day)
                              ? "default"
                              : "outline"
                          }
                          size="sm"
                          onClick={() => handleDayToggle(day)}
                          className={
                            formData.meetingDays.includes(day)
                              ? "bg-[#1877F2] hover:bg-[#166fe5]"
                              : ""
                          }
                        >
                          {day.slice(0, 3)}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="classTime">Heure du Cours</Label>
                      <Input
                        id="classTime"
                        name="classTime"
                        type="time"
                        value={formData.classTime}
                        onChange={handleInputChange}
                      />
                      <p className="text-xs text-gray-500 mt-1">--:-- --</p>
                    </div>
                    <div>
                      <Label htmlFor="classroom">Salle de Classe</Label>
                      <Input
                        id="classroom"
                        name="classroom"
                        value={formData.classroom}
                        onChange={handleInputChange}
                        placeholder="Salle 101"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxStudents">Max Étudiants</Label>
                      <Input
                        id="maxStudents"
                        name="maxStudents"
                        type="number"
                        value={formData.maxStudents ?? ""}
                        onChange={handleInputChange}
                        min="1"
                        max="100"
                        placeholder="Optionnel"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="credits">Crédits</Label>
                      <Input
                        id="credits"
                        name="credits"
                        type="number"
                        value={formData.credits ?? ""}
                        onChange={handleInputChange}
                        min="0.5"
                        max="10"
                        step="0.5"
                        placeholder="Optionnel"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Notes supplémentaires sur le cours..."
                      rows={3}
                    />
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
                    {editingCourse ? "Mettre à Jour le Cours" : "Ajouter le Cours"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {schools.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune école disponible
            </h3>
            <p className="text-gray-500 text-center mb-4">
              Vous devez ajouter au moins une école avant de créer des cours
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => navigate("/fr/schools")}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter Votre Première École
            </Button>
          </CardContent>
        </Card>
      ) : ((showArchived
          ? courses.filter((c: any) => c?.archived === true)
          : courses.filter((c: any) => c?.archived !== true)
        ).length === 0) ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {showArchived ? "Aucun cours archivé" : "Aucun cours actif"}
            </h3>
            {!showArchived && (
              <Button
                className="mt-2 bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={() => setIsDialogOpen(true)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter Votre Premier Cours
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {(showArchived
            ? courses.filter((c: any) => c?.archived === true)
            : courses.filter((c: any) => c?.archived !== true)
          ).map((course: Course) => (
            <Card key={course.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <BookOpen className="mr-2 h-5 w-5 text-[#1877F2]" />
                    {course.title}
                  </span>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(course)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    {(course as any)?.archived === true ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleArchiveCourse((course as any).id, false)}
                        className="text-[#1877F2] hover:text-[#166FE5]"
                      >
                        Désarchiver
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleArchiveCourse((course as any).id, true)}
                        className="text-amber-600 hover:text-amber-700"
                      >
                        Archiver
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(course.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>
                  {course.subject} • {translateGrade(course.grade)} • {translateSemester(course.semester)}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="details">Détails</TabsTrigger>
                    <TabsTrigger value="students">
                      Élèves Inscrits
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="details" className="mt-4">
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-600 line-clamp-2">
                        {course.description}
                      </p>
                      <div className="flex items-center text-gray-500">
                        <MapPin className="mr-1 h-4 w-4" />
                        <span>{course.schoolName}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Calendar className="mr-1 h-4 w-4" />
                        <span>
                          {(course.meetingDays || []).map(translateDay).join(", ")}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        <span>
                          {[
                            ((course as any).classTime ?? (course as any).meetingTime) || "",
                            course.classroom ? `Salle ${course.classroom}` : "",
                          ]
                            .filter(Boolean)
                            .join(" • ")}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Users className="mr-1 h-4 w-4" />
                        <span>
                          {course.maxStudents != null ? `Max ${course.maxStudents} élèves` : ""}
                          {course.maxStudents != null && course.credits != null ? " • " : ""}
                          {course.credits != null
                            ? `${course.credits} ${course.credits === 1 ? "crédit" : "crédits"}`
                            : ""}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(course.startDate).toLocaleDateString('fr-FR')} -{" "}
                        {new Date(course.endDate).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="students" className="mt-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          Inscrits: {(course.enrolledStudents || []).length}
                          {course.maxStudents != null ? `/${course.maxStudents}` : ""}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedCourseForStudents(course);
                            setIsStudentEnrollmentOpen(true);
                          }}
                          disabled={
                            getAvailableStudents(course.id).length === 0
                          }
                        >
                          <UserPlus className="h-3 w-3 mr-1" />
                          Ajouter Élève
                        </Button>
                      </div>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {getEnrolledStudents(course.id).length === 0 ? (
                          <p className="text-xs text-gray-500 text-center py-2">
                            Aucun élève inscrit pour le moment
                          </p>
                        ) : (
                          getEnrolledStudents(course.id).map(
                            (student: Student) => (
                              <div
                                key={student.id}
                                className="flex items-center justify-between bg-gray-50 p-2 rounded text-xs"
                              >
                                <button
                                  onClick={() =>
                                    navigate(`/fr/students/${student.id}`)
                                  }
                                  className="text-[#1877F2] hover:text-[#166FE5] hover:underline cursor-pointer"
                                >
                                  {student.firstName} {student.lastName}
                                </button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  onClick={() =>
                                    handleUnenrollStudent(course.id, student.id)
                                  }
                                  className="h-6 w-6 p-0 text-red-500 hover:text-red-700"
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            ),
                          )
                        )}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
              <CardFooter className="text-xs text-gray-500">
                Créé: {new Date(course.createdAt).toLocaleDateString('fr-FR')}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default CoursesFr;