import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStudents, useCourses } from "@/hooks/useLocalStorage";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Student, Course, StudentMark, BehaviourNote, GoodToKnowNote, GoodNewsNote } from "@/types";
import { ArrowLeft } from "lucide-react";

const StudentView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [students] = useStudents();
  const [courses] = useCourses();
  const [marks] = useLocalStorage<StudentMark[]>("studentMarks", []);
  const [behaviourNotes] = useLocalStorage<BehaviourNote[]>("behaviourNotes", []);
  const [goodToKnowNotes] = useLocalStorage<GoodToKnowNote[]>("goodToKnowNotes", []);
  const [goodNewsNotes] = useLocalStorage<GoodNewsNote[]>("goodNewsNotes", []);

  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="max-w-6xl mx-auto bg-white p-8">
        <p>Student not found</p>
        <Button onClick={() => navigate("/students")}>Back to Students</Button>
      </div>
    );
  }

  const studentCourse = courses.find((c) => c.id === student.courseId);
  const studentCourses = studentCourse ? [studentCourse] : [];

  const studentMarks = marks.filter((m) => m.studentId === student.id);
  const studentBehaviourNotes = behaviourNotes.filter((n) => n.studentId === student.id);
  const studentGoodToKnowNotes = goodToKnowNotes.filter((n) => n.studentId === student.id);
  const studentGoodNewsNotes = goodNewsNotes.filter((n) => n.studentId === student.id);

  const getBehaviourColor = (type: string) => {
    const colors = {
      positive: "bg-green-100 text-green-800 border-green-300",
      concern: "bg-red-100 text-red-800 border-red-300",
      neutral: "bg-gray-100 text-gray-800 border-gray-300",
    };
    return colors[type as keyof typeof colors];
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "learning-style": "bg-blue-100 text-blue-800",
      interest: "bg-purple-100 text-purple-800",
      family: "bg-pink-100 text-pink-800",
      health: "bg-orange-100 text-orange-800",
      other: "bg-gray-100 text-gray-800",
    };
    return colors[category as keyof typeof colors];
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => navigate("/students")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Students
        </Button>
        <h1 className="text-3xl font-bold text-[#1877f2]">
          {student.firstName} {student.lastName}
        </h1>
        <p className="text-gray-600">Grade {student.grade} • {student.email}</p>
      </div>

      <Tabs defaultValue="coursemarks" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="coursemarks">Course Marks</TabsTrigger>
          <TabsTrigger value="marks">Assignment Marks</TabsTrigger>
          <TabsTrigger value="behaviour">Behaviour</TabsTrigger>
          <TabsTrigger value="goodtoknow">Good To Know</TabsTrigger>
          <TabsTrigger value="goodnews">Good News</TabsTrigger>
        </TabsList>

        {/* COURSE MARKS TAB */}
        <TabsContent value="coursemarks" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[#1877f2]">Overall Course Grades</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {studentCourses.map((course) => {
                  const courseMarks = studentMarks.filter((m) => m.courseId === course.id);
                  
                  if (courseMarks.length === 0) {
                    return (
                      <div key={course.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold text-lg">{course.title || course.name}</h3>
                            <p className="text-sm text-gray-500">No assignments graded yet</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl font-bold text-gray-400">--</p>
                            <p className="text-sm text-gray-500">Course Grade</p>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  const average =
                    courseMarks.reduce((sum, m) => sum + m.percentage, 0) / courseMarks.length;
                  const roundedAverage = Math.round(average * 10) / 10;

                  return (
                    <div key={course.id} className="p-4 border rounded-lg bg-blue-50">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-semibold text-lg text-[#1877f2]">
                            {course.title || course.name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Based on {courseMarks.length} assignment{courseMarks.length !== 1 ? 's' : ''}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-4xl font-bold text-[#1877f2]">{roundedAverage}%</p>
                          <p className="text-sm text-gray-600">Course Grade</p>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {studentCourses.length === 0 && (
                  <div className="py-8 text-center text-gray-500">
                    No courses assigned to this student.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MARKS TAB */}
        <TabsContent value="marks" className="space-y-4">
          {studentCourses.map((course) => {
            const courseMarks = studentMarks.filter((m) => m.courseId === course.id);
            if (courseMarks.length === 0) return null;

            const average =
              courseMarks.reduce((sum, m) => sum + m.percentage, 0) / courseMarks.length;

            return (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-[#1877f2]">{course.title || course.name}</CardTitle>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Course Average</p>
                      <p className="text-2xl font-bold text-[#1877f2]">
                        {Math.round(average * 10) / 10}%
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {courseMarks
                      .sort((a, b) => b.date.localeCompare(a.date))
                      .map((mark) => (
                        <div
                          key={mark.id}
                          className="flex justify-between items-start p-3 border rounded-lg"
                        >
                          <div className="flex-1">
                            <p className="font-medium">{mark.assignmentName}</p>
                            <p className="text-sm text-gray-600">
                              {new Date(mark.date).toLocaleDateString()}
                            </p>
                            {mark.notes && (
                              <p className="text-sm text-gray-500 mt-1">{mark.notes}</p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold">
                              {mark.mark}/{mark.maxMark}
                            </p>
                            <p className="text-sm text-gray-600">{mark.percentage}%</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {studentMarks.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No marks recorded yet.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* BEHAVIOUR TAB */}
        <TabsContent value="behaviour" className="space-y-4">
          <div className="space-y-3">
            {studentBehaviourNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id} className={`border-l-4 ${getBehaviourColor(note.type)}`}>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getBehaviourColor(note.type)}`}
                      >
                        {note.type.charAt(0).toUpperCase() + note.type.slice(1)}
                      </span>
                      <span className="text-sm text-gray-600">{note.courseName}</span>
                      <span className="text-sm text-gray-500">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-800 mb-2">{note.description}</p>
                    {note.action && (
                      <p className="text-sm text-gray-600">
                        <strong>Action:</strong> {note.action}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentBehaviourNotes.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No behaviour notes yet.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* GOOD TO KNOW TAB */}
        <TabsContent value="goodtoknow" className="space-y-4">
          <div className="space-y-3">
            {studentGoodToKnowNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id}>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(note.category)}`}
                      >
                        {note.category
                          .split("-")
                          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                          .join(" ")}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-1">{note.title}</h3>
                    <p className="text-gray-600">{note.description}</p>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentGoodToKnowNotes.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No notes yet.
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* GOOD NEWS TAB */}
        <TabsContent value="goodnews" className="space-y-4">
          <div className="space-y-3">
            {studentGoodNewsNotes
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((note) => (
                <Card key={note.id} className="border-l-4 border-l-green-500 bg-green-50">
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-green-700">
                        {note.courseName}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(note.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-1">🎉 {note.title}</h3>
                    <p className="text-gray-700">{note.description}</p>
                  </CardContent>
                </Card>
              ))}
          </div>

          {studentGoodNewsNotes.length === 0 && (
            <Card>
              <CardContent className="py-8 text-center text-gray-500">
                No good news yet.
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentView;