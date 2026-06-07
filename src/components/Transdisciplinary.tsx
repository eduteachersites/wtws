import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage, useCourses } from "@/hooks/useLocalStorage";
import { TransdisciplinaryOpportunity, Course } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Target, BookOpen, Users, CheckSquare, Lightbulb, ClipboardList, Download } from "lucide-react";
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
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

const Transdisciplinary = () => {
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
    // Lesson plan fields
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
      alert("You need at least 2 courses to create a transdisciplinary opportunity");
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
        alert("You can select up to 6 courses");
        return;
      }
      setFormData({
        ...formData,
        courseIds: [...currentIds, courseId]
      });
    }
  };

  const handleArrayChange = (
    index: number,
    value: string,
    field: "objectives" | "materials" | "standards"
  ) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: "objectives" | "materials" | "standards") => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const removeArrayItem = (
    index: number,
    field: "objectives" | "materials" | "standards"
  ) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray });
  };

  const handleActivityChange = (
    index: number,
    field: "name" | "duration" | "description",
    value: string | number
  ) => {
    const newActivities = [...formData.activities];
    newActivities[index] = { ...newActivities[index], [field]: value };
    setFormData({ ...formData, activities: newActivities });
  };

  const addActivity = () => {
    setFormData({
      ...formData,
      activities: [
        ...formData.activities,
        { name: "", duration: 0, description: "" },
      ],
    });
  };

  const removeActivity = (index: number) => {
    const newActivities = formData.activities.filter((_, i) => i !== index);
    setFormData({ ...formData, activities: newActivities });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (wordCount > maxWords) {
      alert(`Please limit your description to ${maxWords} words.`);
      return;
    }

    if (formData.courseIds.length < 2) {
      alert("Please select at least 2 courses");
      return;
    }

    const selectedCourses = courses.filter((c: Course) => 
      formData.courseIds.includes(c.id)
    );

    if (selectedCourses.length !== formData.courseIds.length) {
      alert("Some selected courses not found. Please try again.");
      return;
    }

    const courseNames = selectedCourses.map((c: Course) => c.title);

    // Filter out empty values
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
    setIsAdding(false);
  };

  const handleEdit = (opportunity: TransdisciplinaryOpportunity) => {
    setFormData({
      date: opportunity.date,
      topic: opportunity.topic,
      description: opportunity.description,
      courseIds: opportunity.courseIds,
      objectives: opportunity.objectives?.length > 0 ? opportunity.objectives : [""],
      materials: opportunity.materials?.length > 0 ? opportunity.materials : [""],
      activities: opportunity.activities?.length > 0 ? opportunity.activities : [{ name: "", duration: 0, description: "" }],
      assessment: opportunity.assessment || "",
      differentiation: opportunity.differentiation || "",
      homework: opportunity.homework || "",
      standards: opportunity.standards?.length > 0 ? opportunity.standards : [""],
      notes: opportunity.notes || "",
    });
    setEditingId(opportunity.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setOpportunities(opportunities.filter((opp) => opp.id !== id));
  };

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

  const exportToDocx = async (opportunity: TransdisciplinaryOpportunity) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "Transdisciplinary Opportunity",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Date: ", bold: true }),
              new TextRun(new Date(opportunity.date).toLocaleDateString()),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Topic: ", bold: true }),
              new TextRun(opportunity.topic),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Courses: ", bold: true }),
              new TextRun(opportunity.courseNames.join(", ")),
            ],
          }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Description",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: opportunity.description }),
          new Paragraph({ text: "" }),
          ...(opportunity.objectives && opportunity.objectives.length > 0 ? [
            new Paragraph({
              text: "Objectives",
              heading: HeadingLevel.HEADING_2,
            }),
            ...opportunity.objectives.map(obj => new Paragraph({ text: `• ${obj}` })),
            new Paragraph({ text: "" }),
          ] : []),
          ...(opportunity.materials && opportunity.materials.length > 0 ? [
            new Paragraph({
              text: "Materials",
              heading: HeadingLevel.HEADING_2,
            }),
            ...opportunity.materials.map(mat => new Paragraph({ text: `• ${mat}` })),
            new Paragraph({ text: "" }),
          ] : []),
          ...(opportunity.activities && opportunity.activities.length > 0 ? [
            new Paragraph({
              text: "Activities",
              heading: HeadingLevel.HEADING_2,
            }),
            ...opportunity.activities.flatMap(act => [
              new Paragraph({
                children: [
                  new TextRun({ text: `${act.name} (${act.duration} min)`, bold: true }),
                ],
              }),
              new Paragraph({ text: act.description }),
            ]),
            new Paragraph({ text: "" }),
          ] : []),
          ...(opportunity.assessment ? [
            new Paragraph({
              text: "Assessment",
              heading: HeadingLevel.HEADING_2,
            }),
            new Paragraph({ text: opportunity.assessment }),
            new Paragraph({ text: "" }),
          ] : []),
          ...(opportunity.differentiation ? [
            new Paragraph({
              text: "Differentiation",
              heading: HeadingLevel.HEADING_2,
            }),
            new Paragraph({ text: opportunity.differentiation }),
            new Paragraph({ text: "" }),
          ] : []),
          ...(opportunity.homework ? [
            new Paragraph({
              text: "Homework",
              heading: HeadingLevel.HEADING_2,
            }),
            new Paragraph({ text: opportunity.homework }),
          ] : []),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `transdisciplinary-${opportunity.date}.docx`);
  };

  const exportToTxt = (opportunity: TransdisciplinaryOpportunity) => {
    let content = `
TRANSDISCIPLINARY OPPORTUNITY
==============================

Date: ${new Date(opportunity.date).toLocaleDateString()}
Topic: ${opportunity.topic}
Courses: ${opportunity.courseNames.join(", ")}

DESCRIPTION
${opportunity.description}
`;

    if (opportunity.objectives && opportunity.objectives.length > 0) {
      content += `\nOBJECTIVES\n${opportunity.objectives.map(obj => `• ${obj}`).join("\n")}\n`;
    }

    if (opportunity.materials && opportunity.materials.length > 0) {
      content += `\nMATERIALS\n${opportunity.materials.map(mat => `• ${mat}`).join("\n")}\n`;
    }

    if (opportunity.activities && opportunity.activities.length > 0) {
      content += `\nACTIVITIES\n`;
      opportunity.activities.forEach(act => {
        content += `\n${act.name} (${act.duration} min)\n${act.description}\n`;
      });
    }

    if (opportunity.assessment) {
      content += `\nASSESSMENT\n${opportunity.assessment}\n`;
    }

    if (opportunity.differentiation) {
      content += `\nDIFFERENTIATION\n${opportunity.differentiation}\n`;
    }

    if (opportunity.homework) {
      content += `\nHOMEWORK\n${opportunity.homework}\n`;
    }

    const blob = new Blob([content.trim()], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `transdisciplinary-${opportunity.date}.txt`);
  };

  const exportToPdf = (opportunity: TransdisciplinaryOpportunity) => {
    const doc = new jsPDF();
    let yPos = 20;

    const addText = (text: string, fontSize: number, isBold: boolean = false) => {
      doc.setFontSize(fontSize);
      if (isBold) doc.setFont(undefined, 'bold');
      else doc.setFont(undefined, 'normal');
      const lines = doc.splitTextToSize(text, 170);
      doc.text(lines, 20, yPos);
      yPos += lines.length * (fontSize * 0.5) + 5;
      
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
    };

    addText("Transdisciplinary Opportunity", 18, true);
    addText(`Date: ${new Date(opportunity.date).toLocaleDateString()}`, 12);
    addText(`Topic: ${opportunity.topic}`, 12);
    addText(`Courses: ${opportunity.courseNames.join(", ")}`, 12);
    yPos += 5;

    addText("Description", 14, true);
    addText(opportunity.description, 11);
    yPos += 5;

    if (opportunity.objectives && opportunity.objectives.length > 0) {
      addText("Objectives", 14, true);
      opportunity.objectives.forEach(obj => addText(`• ${obj}`, 11));
      yPos += 5;
    }

    if (opportunity.materials && opportunity.materials.length > 0) {
      addText("Materials", 14, true);
      opportunity.materials.forEach(mat => addText(`• ${mat}`, 11));
      yPos += 5;
    }

    if (opportunity.activities && opportunity.activities.length > 0) {
      addText("Activities", 14, true);
      opportunity.activities.forEach(act => {
        addText(`${act.name} (${act.duration} min)`, 12, true);
        addText(act.description, 11);
      });
      yPos += 5;
    }

    if (opportunity.assessment) {
      addText("Assessment", 14, true);
      addText(opportunity.assessment, 11);
    }

    doc.save(`transdisciplinary-${opportunity.date}.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">
          Transdisciplinary Teaching Opportunities
        </h1>
        <p className="text-gray-600">
          Document cross-subject teaching moments and integrated learning experiences
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={handleAddOpportunityClick}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Opportunity
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Edit Transdisciplinary Opportunity" : "New Transdisciplinary Opportunity"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <input
                    id="date"
                    type="date"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="topic">Topic *</Label>
                  <Input
                    id="topic"
                    value={formData.topic}
                    onChange={(e) =>
                      setFormData({ ...formData, topic: e.target.value })
                    }
                    placeholder="e.g., Climate Change and Social Justice"
                    required
                  />
                </div>
              </div>

              <div>
                <Label>Select Courses (2-6 courses) *</Label>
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
                <p className="text-sm text-gray-500 mt-2">
                  Selected: {formData.courseIds.length} / 6 courses
                </p>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="description">Description of Transdisciplinary Opportunity *</Label>
                  <span
                    className={`text-sm ${
                      wordCount > maxWords ? "text-red-500" : "text-gray-500"
                    }`}
                  >
                    {wordCount} / {maxWords} words
                  </span>
                </div>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe the transdisciplinary opportunity... (up to 500 words)"
                  className="min-h-[200px]"
                  required
                />
              </div>

              {/* Lesson Plan Template */}
              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold text-[#1877f2] mb-4">Lesson Plan</h3>

                {/* Step 1: Learning Objectives */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <Target className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Learning Objectives</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Define clear, measurable learning objectives
                  </p>
                  {formData.objectives.map((objective, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        value={objective}
                        onChange={(e) =>
                          handleArrayChange(index, e.target.value, "objectives")
                        }
                        placeholder={`Objective ${index + 1}: Students will be able to...`}
                      />
                      {formData.objectives.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeArrayItem(index, "objectives")}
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
                    onClick={() => addArrayItem("objectives")}
                  >
                    Add Objective
                  </Button>
                </div>

                {/* Step 2: Materials & Resources */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <BookOpen className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Materials & Resources</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    List all materials, resources, and technology needed
                  </p>
                  {formData.materials.map((material, index) => (
                    <div key={index} className="flex gap-2 mb-2">
                      <Input
                        value={material}
                        onChange={(e) =>
                          handleArrayChange(index, e.target.value, "materials")
                        }
                        placeholder={`Material ${index + 1}: Textbook, whiteboard, projector...`}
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

                {/* Step 3: Lesson Activities */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <Users className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Lesson Activities</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Plan engaging activities with time allocations
                  </p>
                  {formData.activities.map((activity, index) => (
                    <div key={index} className="border rounded p-3 mb-3">
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        <Input
                          value={activity.name}
                          onChange={(e) =>
                            handleActivityChange(index, "name", e.target.value)
                          }
                          placeholder="Activity name"
                        />
                        <Input
                          type="number"
                          value={activity.duration}
                          onChange={(e) =>
                            handleActivityChange(
                              index,
                              "duration",
                              parseInt(e.target.value) || 0
                            )
                          }
                          placeholder="Duration (min)"
                          min="1"
                        />
                        {formData.activities.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeActivity(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                      <Textarea
                        value={activity.description}
                        onChange={(e) =>
                          handleActivityChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        placeholder="Detailed description of the activity..."
                        rows={2}
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addActivity}
                  >
                    Add Activity
                  </Button>
                </div>

                {/* Step 4: Assessment Strategy */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <CheckSquare className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Assessment Strategy</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    How will you assess student understanding?
                  </p>
                  <Textarea
                    value={formData.assessment}
                    onChange={(e) =>
                      setFormData({ ...formData, assessment: e.target.value })
                    }
                    placeholder="Formative assessment: exit tickets, questioning, observation..."
                    rows={3}
                  />
                </div>

                {/* Step 5: Differentiation */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <Lightbulb className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Differentiation</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    How will you accommodate diverse learning needs?
                  </p>
                  <Textarea
                    value={formData.differentiation}
                    onChange={(e) =>
                      setFormData({ ...formData, differentiation: e.target.value })
                    }
                    placeholder="Accommodations for different learning styles, abilities..."
                    rows={3}
                  />
                </div>

                {/* Step 6: Homework & Follow-up */}
                <div className="border rounded-lg p-4 mb-4">
                  <div className="flex items-center mb-3">
                    <ClipboardList className="mr-2 h-5 w-5 text-[#1877F2]" />
                    <h4 className="text-lg font-semibold">Homework & Follow-up</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    Assign meaningful practice and next steps
                  </p>
                  <Textarea
                    value={formData.homework}
                    onChange={(e) =>
                      setFormData({ ...formData, homework: e.target.value })
                    }
                    placeholder="Homework assignments, practice exercises..."
                    rows={3}
                  />
                </div>

                {/* Standards & Notes */}
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <Label>Academic Standards</Label>
                    <p className="text-sm text-gray-600 mb-2">
                      List relevant academic standards
                    </p>
                    {formData.standards.map((standard, index) => (
                      <div key={index} className="flex gap-2 mb-2">
                        <Input
                          value={standard}
                          onChange={(e) =>
                            handleArrayChange(index, e.target.value, "standards")
                          }
                          placeholder={`Standard ${index + 1}: CCSS.ELA-LITERACY...`}
                        />
                        {formData.standards.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeArrayItem(index, "standards")}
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
                      onClick={() => addArrayItem("standards")}
                    >
                      Add Standard
                    </Button>
                  </div>
                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      placeholder="Additional notes, reflections, or reminders..."
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                  disabled={wordCount > maxWords || formData.courseIds.length < 2}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Update" : "Save"} Opportunity
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {opportunities.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No transdisciplinary opportunities yet. Start by adding your first one!
            </CardContent>
          </Card>
        ) : (
          opportunities.map((opportunity) => (
            <Card key={opportunity.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-[#1877f2]">
                      {opportunity.topic}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(opportunity.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <div className="mt-2">
                      <p className="text-sm font-semibold text-gray-700">Courses:</p>
                      <p className="text-sm text-gray-600">
                        {opportunity.courseNames.join(" • ")}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(opportunity)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Opportunity</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this transdisciplinary opportunity?
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(opportunity.id)}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Description:</h4>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {opportunity.description}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    {opportunity.description.trim().split(/\s+/).filter(w => w.length > 0).length} words
                  </p>
                </div>

                {/* Display lesson plan if exists */}
                {opportunity.objectives && opportunity.objectives.length > 0 && (
                  <div className="border-t pt-4 space-y-3">
                    <h4 className="font-semibold text-[#1877f2]">Lesson Plan:</h4>
                    
                    {opportunity.objectives.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Objectives:</p>
                        <ul className="list-disc list-inside text-sm text-gray-600">
                          {opportunity.objectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {opportunity.materials && opportunity.materials.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Materials:</p>
                        <ul className="list-disc list-inside text-sm text-gray-600">
                          {opportunity.materials.map((mat, i) => (
                            <li key={i}>{mat}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {opportunity.activities && opportunity.activities.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Activities:</p>
                        {opportunity.activities.map((act, i) => (
                          <div key={i} className="ml-4 mb-2 text-sm">
                            <p className="font-medium text-gray-700">{act.name} ({act.duration} min)</p>
                            <p className="text-gray-600">{act.description}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {opportunity.assessment && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Assessment:</p>
                        <p className="text-sm text-gray-600">{opportunity.assessment}</p>
                      </div>
                    )}

                    {opportunity.differentiation && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Differentiation:</p>
                        <p className="text-sm text-gray-600">{opportunity.differentiation}</p>
                      </div>
                    )}

                    {opportunity.homework && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700">Homework:</p>
                        <p className="text-sm text-gray-600">{opportunity.homework}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-4 pt-4 border-t space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Export as:</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToDocx(opportunity)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .docx
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToTxt(opportunity)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .txt
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToPdf(opportunity)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .pdf
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Transdisciplinary;