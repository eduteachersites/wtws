import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Student, Course, School } from "@/types";
import { useStudents, useCourses, useSchools } from "@/hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";
import {
  PlusCircle,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  Search,
  Eye,
  FileEdit,
  UserCircle,
  Users,
} from "lucide-react";
import GradeSelect from "@/components/GradeSelect";

// Helper: translate common English grade labels to French display
const translateGrade = (value: string = "") => {
  const s = (value || "").trim();
  if (!s) return s;
  const map: Record<string, string> = {
    Kindergarten: "Maternelle",
    "Pre-K": "Pré-maternelle",
    PreK: "Pré-maternelle",
    "K": "Maternelle",
  };
  if (map[s]) return map[s];
  // Patterns like "1st Grade", "2nd", "Grade 3", "4th grade"
  const m = s.match(/^(?:Grade\s*)?(\d{1,2})(?:st|nd|rd|th)?(?:\s*Grade)?$/i);
  if (m) {
    const n = parseInt(m[1], 10);
    const suffix = n === 1 ? "re" : "e";
    return `${n}${suffix} année`;
  }
  return s; // fallback
};

const StudentsFr = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useStudents();
  const [courses] = useCourses();
  const [schools] = useSchools();
  const [showArchived, setShowArchived] = useState(false);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    grade: "",
    studentId: "",
    courseId: "",
    schoolId: "",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    address: "",
    emergencyContact: "",
    emergencyPhone: "",
    medicalNotes: "",
    behaviorNotes: "",
    academicNotes: "",
  });

  // Handle basic input changes (used for dateOfBirth and any simple inputs)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      grade: "",
      studentId: "",
      courseId: "",
      schoolId: "",
      parentName: "",
      parentEmail: "",
      parentPhone: "",
      address: "",
      emergencyContact: "",
      emergencyPhone: "",
      medicalNotes: "",
      behaviorNotes: "",
      academicNotes: "",
    });
    setEditingStudent(null);
  };

  const handleAddStudentClick = () => {
    if (courses.length === 0) {
      alert("Vous devez d'abord ajouter un cours");
      return;
    }
    resetForm();
    setIsAddDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.grade) {
      alert("Veuillez sélectionner un niveau");
      return;
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId,
    );
    const selectedSchoolId = (formData.schoolId || (selectedCourse ? (selectedCourse as any).schoolId : "")) as string;
    const selectedSchool = schools.find(
      (school: School) => school.id === selectedSchoolId,
    );

    if (!selectedCourse) {
      alert("Veuillez sélectionner un cours");
      return;
    }
    if (!selectedSchool) {
      alert("École associée introuvable pour ce cours. Veuillez vérifier vos écoles.");
      return;
    }

    if (editingStudent) {
      const updatedStudent: Student = {
        ...editingStudent,
        ...formData,
        courseName: selectedCourse.title,
        schoolId: selectedSchool.id,
        schoolName: selectedSchool.name,
        updatedAt: new Date().toISOString(),
      };
      setStudents(
        students.map((student: Student) =>
          student.id === editingStudent.id ? updatedStudent : student,
        ),
      );
    } else {
      const newStudent: Student = {
        id: Date.now().toString(),
        ...formData,
        courseName: selectedCourse.title,
        schoolId: selectedSchool.id,
        schoolName: selectedSchool.name,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setStudents([...students, newStudent]);
    }

    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setFormData({
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      phone: student.phone || "",
      dateOfBirth: student.dateOfBirth,
      grade: student.grade,
      studentId: student.studentId,
      courseId: student.courseId,
      schoolId: student.schoolId,
      parentName: student.parentName || "",
      parentEmail: student.parentEmail || "",
      parentPhone: student.parentPhone || "",
      address: student.address || "",
      emergencyContact: student.emergencyContact || "",
      emergencyPhone: student.emergencyPhone || "",
      medicalNotes: student.medicalNotes || "",
      behaviorNotes: student.behaviorNotes || "",
      academicNotes: student.academicNotes || "",
    });
    setIsAddDialogOpen(true);
  };

  const filteredStudents = students.filter((student: Student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });
  const visibleStudents = filteredStudents.filter((s: any) =>
    showArchived ? s?.archived === true : s?.archived !== true,
  );

  return (
    <div className="max-w-7xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2]">Gestion des Élèves</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? "Élèves actifs" : "Élèves archivés"}
          </Button>
          <Button
            onClick={handleAddStudentClick}
            className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Ajouter un Élève
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            type="text"
            placeholder="Rechercher des élèves..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {visibleStudents.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-gray-500">
            <Users className="mx-auto h-12 w-12 mb-4 text-gray-300" />
            <p>{showArchived ? "Aucun élève archivé" : "Aucun élève actif pour le moment"}</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleStudents.map((student) => (
            <Card key={student.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-[#1877f2] flex items-center justify-between">
                  <span>
                    {student.firstName} {student.lastName}
                  </span>
                </CardTitle>
                <p className="text-sm text-gray-500">
                  {translateGrade(student.grade)}
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-500">
                    <Mail className="mr-1 h-4 w-4" />
                    <span>{student.email}</span>
                  </div>
                  {student.phone && (
                    <div className="flex items-center text-gray-500">
                      <Phone className="mr-1 h-4 w-4" />
                      <span>{student.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center text-gray-500">
                    <BookOpen className="mr-1 h-4 w-4" />
                    <span>{student.courseName}</span>
                  </div>
                  {student.dateOfBirth && (
                    <div className="flex items-center text-gray-500">
                      <Calendar className="mr-1 h-4 w-4" />
                      <span>
                        Né(e) le: {new Date(student.dateOfBirth).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleEditStudent(student)}
                  >
                    <UserCircle className="mr-1 h-4 w-4" />
                    Modifier
                  </Button>
                  <Button
                    className="w-full bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                    onClick={() => navigate(`/fr/students/${student.id}/reporting`)}
                  >
                    <FileEdit className="mr-1 h-4 w-4" />
                    Rapports
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate(`/fr/students/${student.id}/view`)}
                  >
                    <Eye className="mr-1 h-4 w-4" />
                    Voir
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center pt-3">
                <span className="text-xs text-gray-500">
                  Créé: {new Date(student.createdAt).toLocaleDateString('fr-FR')}
                </span>
                <div className="flex items-center gap-1">
                  {(student as any)?.archived === true ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setStudents(
                          students.map((s: any) =>
                            s.id === (student as any).id ? { ...s, archived: false, updatedAt: new Date().toISOString() } : s,
                          ),
                        )
                      }
                      className="text-[#1877f2] hover:text-[#166FE5]"
                    >
                      Désarchiver
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        setStudents(
                          students.map((s: any) =>
                            s.id === (student as any).id ? { ...s, archived: true, updatedAt: new Date().toISOString() } : s,
                          ),
                        )
                      }
                      className="text-amber-600 hover:text-amber-700"
                    >
                      Archiver
                    </Button>
                  )}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">
              {editingStudent ? "Modifier l'Élève" : "Ajouter un Élève"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">Prénom *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Nom *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Courriel *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <GradeSelect
                  value={formData.grade}
                  onChange={(value) => setFormData({ ...formData, grade: value })}
                  required
                  locale="fr"
                />
              </div>
              <div>
                <Label htmlFor="dateOfBirth">Date de naissance</Label>
                <Input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth || ""}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="courseId">Cours *</Label>
              <Select
                value={formData.courseId}
                onValueChange={(value) => {
                  const course = courses.find((c: Course) => c.id === value);
                  setFormData({
                    ...formData,
                    courseId: value,
                    schoolId: (course as any)?.schoolId || formData.schoolId || "",
                  });
                }}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un cours" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map((course) => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="parentName">Nom du Parent</Label>
                <Input
                  id="parentName"
                  value={formData.parentName}
                  onChange={(e) =>
                    setFormData({ ...formData, parentName: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="parentEmail">Courriel du Parent</Label>
                <Input
                  id="parentEmail"
                  type="email"
                  value={formData.parentEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, parentEmail: e.target.value })
                  }
                />
              </div>
              <div>
                <Label htmlFor="parentPhone">Téléphone du Parent</Label>
                <Input
                  id="parentPhone"
                  type="tel"
                  value={formData.parentPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, parentPhone: e.target.value })
                  }
                />
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                Annuler
              </Button>
              <Button
                type="submit"
                className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
              >
                Enregistrer
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StudentsFr;