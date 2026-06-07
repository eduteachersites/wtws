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
import { useLessonPlans, useCourses } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  FileText,
  Clock,
  Target,
  BookOpen,
  CheckSquare,
  Calendar,
  Users,
  Lightbulb,
  ClipboardList,
  Download,
} from "lucide-react";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

const LessonPlanning = () => {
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
    // NEW: Opportunities fields (max 200 words each)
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
      // NEW: Opportunities fields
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

  // Word counter helper
  const countWords = (text: string) => (text ? text.trim().split(/\s+/).filter(Boolean).length : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate opportunity fields <= 200 words each
    const limits: { key: keyof typeof formData; label: string }[] = [
      { key: "transdisciplinaryOpp", label: "Transdisciplinary Opportunity" },
      { key: "socialEmotionalOpp", label: "Social Emotional Opportunity" },
      { key: "playGamesOpp", label: "Play/Games Opportunity" },
      { key: "outdoorsOpp", label: "Outdoors Opportunity" },
      { key: "artsIntegrationOpp", label: "Arts Integration Opportunity" },
      { key: "inquiryBasedOpp", label: "Inquiry Based Opportunity" },
      { key: "stemOpp", label: "STEM Opportunity" },
    ];
    for (const { key, label } of limits) {
      if (countWords((formData as any)[key]) > 200) {
        alert(`${label} must be 200 words or fewer.`);
        return;
      }
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId,
    );
    if (!selectedCourse) {
      alert("Please select a course");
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
      // NEW: map opportunities if present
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
    if (confirm("Are you sure you want to delete this lesson plan?")) {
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

  const exportToDocx = async (lesson: any) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "Lesson Plan",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Date: ", bold: true }),
              new TextRun(new Date(lesson.date).toLocaleDateString()),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Course: ", bold: true }),
              new TextRun(lesson.courseName),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Duration: ", bold: true }),
              new TextRun(`${lesson.duration} minutes`),
            ],
          }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Lesson Objective",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: lesson.lessonObjective || "" }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Teaching Activities",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: lesson.teachingActivities || "" }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Assessment",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: lesson.assessment || "" }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `lesson-plan-${lesson.date}.docx`);
  };

  const exportToTxt = (lesson: any) => {
    const content = `
LESSON PLAN
===========

Date: ${new Date(lesson.date).toLocaleDateString()}
Course: ${lesson.courseName}
Duration: ${lesson.duration} minutes

LESSON OBJECTIVE
${lesson.lessonObjective || ""}

TEACHING ACTIVITIES
${lesson.teachingActivities || ""}

ASSESSMENT
${lesson.assessment || ""}

NOTES
${lesson.notes || ""}
    `.trim();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `lesson-plan-${lesson.date}.txt`);
  };

  const exportToPdf = (lesson: any) => {
    const doc = new jsPDF();
    let yPos = 20;

    doc.setFontSize(18);
    doc.text("Lesson Plan", 20, yPos);
    yPos += 15;

    doc.setFontSize(12);
    doc.text(`Date: ${new Date(lesson.date).toLocaleDateString()}`, 20, yPos);
    yPos += 8;
    doc.text(`Course: ${lesson.courseName}`, 20, yPos);
    yPos += 8;
    doc.text(`Duration: ${lesson.duration} minutes`, 20, yPos);
    yPos += 15;

    doc.setFontSize(14);
    doc.text("Lesson Objective", 20, yPos);
    yPos += 8;
    doc.setFontSize(11);
    const objectiveLines = doc.splitTextToSize(lesson.lessonObjective || "", 170);
    doc.text(objectiveLines, 20, yPos);
    yPos += objectiveLines.length * 7 + 10;

    doc.setFontSize(14);
    doc.text("Teaching Activities", 20, yPos);
    yPos += 8;
    doc.setFontSize(11);
    const activitiesLines = doc.splitTextToSize(lesson.teachingActivities || "", 170);
    doc.text(activitiesLines, 20, yPos);

    doc.save(`lesson-plan-${lesson.date}.pdf`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
            Lesson Planning
          </h1>
          <p className="text-gray-600">
            Create comprehensive lesson plans with your professor's template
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
              Create Lesson Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingLesson ? "Edit Lesson Plan" : "Create New Lesson Plan"}
              </DialogTitle>
              <DialogDescription>
                Course Planning Template #1
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-6 py-4">
                {/* Form Header */}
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
                    <Label htmlFor="day">Day</Label>
                    <Input
                      id="day"
                      name="day"
                      value={formData.day}
                      onChange={handleInputChange}
                      placeholder="Monday, Tuesday, etc."
                    />
                  </div>
                  <div>
                    <Label htmlFor="courseId">Course/Subject and Level *</Label>
                    <Select
                      value={formData.courseId}
                      onValueChange={(value) =>
                        setFormData({ ...formData, courseId: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a course" />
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
                    <Label htmlFor="generalSubject">General Subject</Label>
                    <Input
                      id="generalSubject"
                      name="generalSubject"
                      value={formData.generalSubject}
                      onChange={handleInputChange}
                      placeholder="Main theme of the lesson"
                    />
                  </div>
                  <div>
                    <Label htmlFor="duration">Time (minutes) *</Label>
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

                {/* Outcomes */}
                <div className="border rounded-lg p-4 bg-blue-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Learning Outcomes
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="generalOutcome">General Outcome (RAG)</Label>
                      <Textarea
                        id="generalOutcome"
                        name="generalOutcome"
                        value={formData.generalOutcome}
                        onChange={handleInputChange}
                        placeholder="General curriculum learning outcome"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="specificOutcome">Specific Outcome (RAS)</Label>
                      <Textarea
                        id="specificOutcome"
                        name="specificOutcome"
                        value={formData.specificOutcome}
                        onChange={handleInputChange}
                        placeholder="Specific learning outcome"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="lessonObjective">Lesson Objective *</Label>
                      <Textarea
                        id="lessonObjective"
                        name="lessonObjective"
                        value={formData.lessonObjective}
                        onChange={handleInputChange}
                        required
                        placeholder="What do you want students to learn, know, do?"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Materials and Resources */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Materials and Resources
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Materials</Label>
                      <p className="text-sm text-gray-600 mb-2">
                        What will you use? What will students use?
                      </p>
                      {formData.materials.map((material, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={material}
                            onChange={(e) =>
                              handleArrayChange(index, e.target.value, "materials")
                            }
                            placeholder={`Material ${index + 1}`}
                          />
                          {formData.materials.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem(index, "materials")}
                            >
                              Remove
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
                        Add Material
                      </Button>
                    </div>

                    <div>
                      <Label>Resources</Label>
                      {formData.resources.map((resource, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            value={resource}
                            onChange={(e) =>
                              handleArrayChange(index, e.target.value, "resources")
                            }
                            placeholder={`Resource ${index + 1}`}
                          />
                          {formData.resources.length > 1 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeArrayItem(index, "resources")}
                            >
                              Remove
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
                        Add Resource
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Differentiation - NEW */}
                <div className="border rounded-lg p-4 bg-purple-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Differentiation Needed
                  </h3>
                  <Textarea
                    id="differentiation"
                    name="differentiation"
                    value={formData.differentiation}
                    onChange={handleInputChange}
                    placeholder="What adaptations or modifications are needed for different students?"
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
                      <Label htmlFor="hook">Hook</Label>
                      <Textarea
                        id="hook"
                        name="hook"
                        value={formData.hook}
                        onChange={handleInputChange}
                        placeholder="How will you capture students' attention?"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="priorKnowledge">Prior Knowledge/Review</Label>
                      <Textarea
                        id="priorKnowledge"
                        name="priorKnowledge"
                        value={formData.priorKnowledge}
                        onChange={handleInputChange}
                        placeholder="What prior knowledge should students have?"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Teaching Activities */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Teaching Activities
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Include all adaptations, modifications, or IEP activities that may be necessary
                  </p>
                  <Textarea
                    id="teachingActivities"
                    name="teachingActivities"
                    value={formData.teachingActivities}
                    onChange={handleInputChange}
                    required
                    placeholder="Describe teaching and learning activities..."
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
                    placeholder="How will you consolidate learning?"
                    rows={4}
                  />
                </div>

                {/* Assessment */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Assessment
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    How will you know if students have achieved the outcome?
                  </p>
                  <Textarea
                    id="assessment"
                    name="assessment"
                    value={formData.assessment}
                    onChange={handleInputChange}
                    required
                    placeholder="Assessment methods..."
                    rows={4}
                  />
                </div>

                {/* Optional Sections - NEW */}
                <div className="border rounded-lg p-4 bg-orange-50">
                  <h3 className="text-lg font-semibold mb-3 text-[#1877F2]">
                    Additional Sections (Optional)
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="groupWork">Group Work (Optional)</Label>
                      <Textarea
                        id="groupWork"
                        name="groupWork"
                        value={formData.groupWork}
                        onChange={handleInputChange}
                        placeholder="Describe group work activities..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="independentWork">Independent Work (Optional)</Label>
                      <Textarea
                        id="independentWork"
                        name="independentWork"
                        value={formData.independentWork}
                        onChange={handleInputChange}
                        placeholder="Describe independent work activities..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="selLesson">SEL Lesson Incorporation (Optional)</Label>
                      <Textarea
                        id="selLesson"
                        name="selLesson"
                        value={formData.selLesson}
                        onChange={handleInputChange}
                        placeholder="How are you incorporating social-emotional learning?"
                        rows={3}
                      />
                    </div>
                  </div>
                </div>

                {/* Notes and Reflection */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label htmlFor="notes">Notes for Later Reflection</Label>
                    <Textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Housekeeping/Reminders to yourself"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="reflection">Reflection</Label>
                    <Textarea
                      id="reflection"
                      name="reflection"
                      value={formData.reflection}
                      onChange={handleInputChange}
                      placeholder="How did the lesson go?"
                      rows={3}
                    />
                  </div>
                </div>

                {/* NEW: Opportunities Section */}
                <div className="border rounded-lg p-4 bg-blue-50">
                  <h2 className="text-lg font-semibold mb-3 text-[#1877F2]">Opportunities</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="transdisciplinaryOpp">Transdisciplinary Opportunity</Label>
                      <Textarea
                        id="transdisciplinaryOpp"
                        name="transdisciplinaryOpp"
                        value={formData.transdisciplinaryOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.transdisciplinaryOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="socialEmotionalOpp">Social Emotional Opportunity</Label>
                      <Textarea
                        id="socialEmotionalOpp"
                        name="socialEmotionalOpp"
                        value={formData.socialEmotionalOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.socialEmotionalOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="playGamesOpp">Play/Games Opportunity</Label>
                      <Textarea
                        id="playGamesOpp"
                        name="playGamesOpp"
                        value={formData.playGamesOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.playGamesOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="outdoorsOpp">Outdoors Opportunity</Label>
                      <Textarea
                        id="outdoorsOpp"
                        name="outdoorsOpp"
                        value={formData.outdoorsOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.outdoorsOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="artsIntegrationOpp">Arts Integration Opportunity</Label>
                      <Textarea
                        id="artsIntegrationOpp"
                        name="artsIntegrationOpp"
                        value={formData.artsIntegrationOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.artsIntegrationOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="inquiryBasedOpp">Inquiry Based Opportunity</Label>
                      <Textarea
                        id="inquiryBasedOpp"
                        name="inquiryBasedOpp"
                        value={formData.inquiryBasedOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.inquiryBasedOpp)} / 200 words</p>
                    </div>
                    <div>
                      <Label htmlFor="stemOpp">STEM Opportunity</Label>
                      <Textarea
                        id="stemOpp"
                        name="stemOpp"
                        value={formData.stemOpp}
                        onChange={handleInputChange}
                        placeholder="Up to 200 words"
                        rows={3}
                      />
                      <p className="text-xs text-gray-500 mt-1">{countWords(formData.stemOpp)} / 200 words</p>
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
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  {editingLesson ? "Update Plan" : "Create Plan"}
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
              No courses available
            </h3>
            <p className="text-gray-500 text-center mb-4">
              You need to add at least one course before creating lesson plans
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => (window.location.href = "/courses")}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Your First Course
            </Button>
          </CardContent>
        </Card>
      ) : lessonPlans.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No lesson plans yet
            </h3>
            <p className="text-gray-500 text-center mb-4">
              Get started by creating your first lesson plan using your professor's template
            </p>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsDialogOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Your First Lesson Plan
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
                    {lesson.lessonObjective?.substring(0, 50) || "Lesson plan"}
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
                    <span>{new Date(lesson.date).toLocaleDateString()}</span>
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
                
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Export as:</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToDocx(lesson)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .docx
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToTxt(lesson)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .txt
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToPdf(lesson)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .pdf
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="text-xs text-gray-500">
                Created: {new Date(lesson.createdAt).toLocaleDateString()}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default LessonPlanning;