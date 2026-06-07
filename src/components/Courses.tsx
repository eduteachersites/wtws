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
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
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

const Courses = () => {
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
    "Math",
    "Mathematics",
    "English Language Arts",
    "Science",
    "Social Studies",
    "History",
    "Geography",
    "Physics",
    "Chemistry",
    "Biology",
    "Art",
    "Music",
    "Physical Education",
    "Foreign Language",
    "Computer Science",
    "Health",
    "Drama",
    "Psychology",
    "Philosophy",
    "French",
    "Spanish",
    "German",
    "Latin",
    "Outdoor Education",
    "Indigenous Studies",
    "Social Emotional Learning",
    "Business",
    "Environmental Science",
    "I.T.",
    "Homeroom",
    "All Subjects",
    "Other",
  ];

  const grades = [
    "Pre-K",
    "Kindergarten",
    "1st Grade",
    "2nd Grade",
    "3rd Grade",
    "4th Grade",
    "5th Grade",
    "6th Grade",
    "7th Grade",
    "8th Grade",
    "9th Grade",
    "10th Grade",
    "11th Grade",
    "12th Grade",
    "College Freshman",
    "College Sophomore",
    "College Junior",
    "College Senior",
    "Graduate",
  ];

  const weekDays = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleAddCourseClick = () => {
    if (schools.length === 0) {
      alert("You have to add a school first");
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
      alert("Please select a school");
      return;
    }

    const selectedSchool = schools.find(
      (school: School) => school.id === formData.schoolId,
    );
    
    if (!selectedSchool) {
      alert("Selected school not found. Please try again.");
      return;
    }

    if (formData.meetingDays.length === 0) {
      alert("Please select at least one class day");
      return;
    }

    if (editingCourse) {
      // Update existing course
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
      // Create new course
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
      classroom: course.classroom,
      maxStudents: course.maxStudents ?? undefined,
      credits: course.credits ?? undefined,
      notes: course.notes || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this course?")) {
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
      .filter((student: Student) => (student as any)?.archived !== true)
      .filter((student: Student) => enrolledStudentIds.includes(student.id));
  };

  const getAvailableStudents = (courseId: string) => {
    const course = courses.find((c: Course) => c.id === courseId);
    const enrolledStudentIds = course?.enrolledStudents || [];
    return students.filter(
      (student: Student) =>
        (student as any)?.archived !== true && !enrolledStudentIds.includes(student.id),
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
            Courses Management
          </h1>
          <p className="text-gray-600">Manage your teaching courses</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowArchived(!showArchived)}>
            {showArchived ? "Active Courses" : "Archived Courses"}
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={handleAddCourseClick}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Course
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingCourse ? "Edit Course" : "Add New Course"}
                </DialogTitle>
                <DialogDescription>
                  {editingCourse
                    ? "Update course information"
                    : "Enter the details for the new course"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Course Title *</Label>
                      <Input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        required
                        placeholder="English Literature 101"
                      />
                    </div>
                    <div>
                      <Label htmlFor="schoolId">School *</Label>
                      <Select
                        value={formData.schoolId}
                        onValueChange={(value) =>
                          setFormData({ ...formData, schoolId: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a school" />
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
                      placeholder="Course description and objectives..."
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="subject">Subject *</Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) =>
                          setFormData({ ...formData, subject: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select subject" />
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
                      <Label htmlFor="grade">Grade Level *</Label>
                      <Select
                        value={formData.grade}
                        onValueChange={(value) =>
                          setFormData({ ...formData, grade: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select grade" />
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
                      <Label htmlFor="semester">Semester *</Label>
                      <Select
                        value={formData.semester}
                        onValueChange={(value) =>
                          setFormData({ ...formData, semester: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select semester" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Fall">Fall</SelectItem>
                          <SelectItem value="Spring">Spring</SelectItem>
                          <SelectItem value="Summer">Summer</SelectItem>
                          <SelectItem value="Winter">Winter</SelectItem>
                          <SelectItem value="Year-long">Year-long</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Start Date *</Label>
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
                      <Label htmlFor="endDate">End Date *</Label>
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
                    <Label>Class Days *</Label>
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
                      <Label htmlFor="classTime">Class Time</Label>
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
                      <Label htmlFor="classroom">Classroom</Label>
                      <Input
                        id="classroom"
                        name="classroom"
                        value={formData.classroom}
                        onChange={handleInputChange}
                        placeholder="Room 101"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxStudents">Max Students</Label>
                      <Input
                        id="maxStudents"
                        name="maxStudents"
                        type="number"
                        value={formData.maxStudents ?? ""}
                        onChange={handleInputChange}
                        min="1"
                        max="100"
                        placeholder="Optional"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="credits">Credits</Label>
                      <Input
                        id="credits"
                        name="credits"
                        type="number"
                        value={formData.credits ?? ""}
                        onChange={handleInputChange}
                        min="0.5"
                        max="10"
                        step="0.5"
                        placeholder="Optional"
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
                      placeholder="Additional notes about the course..."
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
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  >
                    {editingCourse ? "Update Course" : "Add Course"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Student Enrollment Dialog */}
        <Dialog
          open={isStudentEnrollmentOpen}
          onOpenChange={setIsStudentEnrollmentOpen}
        >
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add Students to Course</DialogTitle>
              <DialogDescription>
                {selectedCourseForStudents?.title} - Select students to enroll
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              {selectedCourseForStudents &&
              getAvailableStudents(selectedCourseForStudents.id).length ===
                0 ? (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    No available students to enroll
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    All existing students are already enrolled or you need to
                    create student profiles first
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedCourseForStudents &&
                    getAvailableStudents(selectedCourseForStudents.id).map(
                      (student: Student) => (
                        <div
                          key={student.id}
                          className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <div>
                            <p className="font-medium">
                              {student.firstName} {student.lastName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {student.grade} • ID: {student.studentId}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => {
                              handleEnrollStudent(
                                selectedCourseForStudents.id,
                                student.id,
                              );
                            }}
                            className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                          >
                            <UserPlus className="h-4 w-4 mr-1" />
                            Enroll
                          </Button>
                        </div>
                      ),
                    )}
                </div>
              )}
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsStudentEnrollmentOpen(false)}
              >
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {schools.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No schools available
            </h3>
            <p className="text-gray-500 text-center mb-4">
              You need to add at least one school before creating courses
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => navigate("/schools")}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Your First School
            </Button>
          </CardContent>
        </Card>
      ) : (!showArchived && courses.filter((c: any) => c?.archived === true).length === courses.length) || (showArchived && courses.filter((c: any) => c?.archived === true).length === 0) ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {showArchived ? "No archived courses" : "No active courses"}
            </h3>
            <p className="text-gray-500 text-center mb-4">
              {showArchived ? "Switch back to Active Courses to manage current classes" : "Get started by adding your first course"}
            </p>
            {!showArchived && (
              <Button
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={() => setIsDialogOpen(true)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Your First Course
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses
            .filter((c: any) => (showArchived ? c?.archived === true : c?.archived !== true))
            .map((course: Course) => (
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
                        Unarchive
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleArchiveCourse((course as any).id, true)}
                        className="text-amber-600 hover:text-amber-700"
                      >
                        Archive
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
                  {course.subject} • {course.grade} • {course.semester}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="details" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="students">
                      Students Enrolled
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
                        <span>{course.meetingDays.join(", ")}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Clock className="mr-1 h-4 w-4" />
                        <span>
                          {[
                            ((course as any).classTime ?? (course as any).meetingTime) || "",
                            course.classroom ? `Room ${course.classroom}` : "",
                          ]
                            .filter(Boolean)
                            .join(" • ")}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Users className="mr-1 h-4 w-4" />
                        <span>
                          {course.maxStudents != null ? `Max ${course.maxStudents} students` : ""}
                          {course.maxStudents != null && course.credits != null ? " • " : ""}
                          {course.credits != null ? `${course.credits} credits` : ""}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(course.startDate).toLocaleDateString()} -{" "}
                        {new Date(course.endDate).toLocaleDateString()}
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="students" className="mt-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          Enrolled: {(course.enrolledStudents || []).length}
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
                          Add Student
                        </Button>
                      </div>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {getEnrolledStudents(course.id).length === 0 ? (
                          <p className="text-xs text-gray-500 text-center py-2">
                            No students enrolled yet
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
                                    navigate(`/students/${student.id}`)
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
                Created: {new Date(course.createdAt).toLocaleDateString()}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Courses;