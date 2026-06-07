import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { Student, Course } from "@/types";
import { useStudents, useCourses } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  Users,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  Search,
  Eye,
  FileEdit,
} from "lucide-react";
import GradeSelect from "@/components/GradeSelect";

const Students = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useStudents();
  const [courses] = useCourses();
  const [showArchived, setShowArchived] = useState(false);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    grade: "",
    dateOfBirth: "",
    courseId: "",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
  });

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
      grade: "",
      dateOfBirth: "",
      courseId: "",
      parentName: "",
      parentEmail: "",
      parentPhone: "",
    });
    setEditingStudent(null);
  };

  const handleAddStudentClick = () => {
    if (courses.length === 0) {
      alert("You have to add a course first");
      return;
    }
    resetForm();
    setIsAddDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.grade) {
      alert("Please select a grade");
      return;
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId
    );

    if (!selectedCourse) {
      alert("Please select a course");
      return;
    }

    if (editingStudent) {
      const updatedStudent: Student = {
        ...editingStudent,
        ...formData,
        courseName: selectedCourse.title,
        schoolId: selectedCourse.schoolId,
        schoolName: selectedCourse.schoolName,
        studentId: editingStudent.studentId,
        updatedAt: new Date().toISOString(),
      };
      setStudents(
        students.map((student: Student) =>
          student.id === editingStudent.id ? updatedStudent : student
        )
      );
    } else {
      const newStudent: Student = {
        id: Date.now().toString(),
        ...formData,
        courseName: selectedCourse.title,
        schoolId: selectedCourse.schoolId,
        schoolName: selectedCourse.schoolName,
        studentId: `STU-${Date.now()}`,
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
      grade: student.grade,
      dateOfBirth: student.dateOfBirth,
      courseId: student.courseId,
      parentName: student.parentName || "",
      parentEmail: student.parentEmail || "",
      parentPhone: student.parentPhone || "",
    });
    setIsAddDialogOpen(true);
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student: Student) => student.id !== id));
    }
  };

  const filteredStudents = students.filter((student: Student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });
  const visibleStudents = filteredStudents.filter((s: any) =>
    showArchived ? s?.archived === true : s?.archived !== true,
  );

  return (
    <div className="max-w-7xl mx-auto bg-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2]">Students</h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? "Active Students" : "Archived Students"}
          </Button>
          <Button
            onClick={handleAddStudentClick}
            className="bg-[#42B72A] hover:bg-[#36A420] text-white"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Add Student
          </Button>
        </div>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            type="text"
            placeholder="Search students..."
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
            <p>{showArchived ? "No archived students" : "No students found. Add your first student to get started!"}</p>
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
                <p className="text-sm text-gray-500">{student.grade}</p>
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
                        Born: {new Date(student.dateOfBirth).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => handleEditStudent(student)}
                  >
                    <Edit className="mr-1 h-3 w-3" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    className="w-full bg-[#42B72A] hover:bg-[#36A420] text-white"
                    onClick={() => navigate(`/students/${student.id}/reports`)}
                  >
                    <FileEdit className="mr-1 h-3 w-3" />
                    Reports
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => navigate(`/students/${student.id}/view`)}
                  >
                    <Eye className="mr-1 h-3 w-3" />
                    View
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between items-center pt-3">
                <span className="text-xs text-gray-500">
                  Created: {new Date(student.createdAt).toLocaleDateString()}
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
                      Unarchive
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
                      Archive
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteStudent(student.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* Dialog for Add/Edit Student */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-[#1877f2]">
              {editingStudent ? "Edit Student" : "Add New Student"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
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
                <Label htmlFor="lastName">Last Name *</Label>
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
                <Label htmlFor="email">Email *</Label>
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
                <Label htmlFor="phone">Phone</Label>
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
                  locale="en"
                />
              </div>
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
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
              <Label htmlFor="courseId">Class *</Label>
              <Select
                value={formData.courseId}
                onValueChange={(value) =>
                  setFormData({ ...formData, courseId: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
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

            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold mb-3 text-[#1877f2]">
                Parent/Guardian Information
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="parentName">Parent Name</Label>
                  <Input
                    id="parentName"
                    value={formData.parentName}
                    onChange={(e) =>
                      setFormData({ ...formData, parentName: e.target.value })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="parentEmail">Parent Email</Label>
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
                  <Label htmlFor="parentPhone">Parent Phone</Label>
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
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsAddDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              >
                {editingStudent ? "Update Student" : "Add Student"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Students;