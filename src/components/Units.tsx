import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage, useCourses } from "@/hooks/useLocalStorage";
import { Unit, UnitSegment, Course } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Download } from "lucide-react";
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
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";

const Units = () => {
  const [units, setUnits] = useLocalStorage<Unit[]>("units", []);
  const [courses] = useCourses();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    topic: "",
    courseId: "",
  });
  const [segments, setSegments] = useState<UnitSegment[]>([]);
  const [newSegmentName, setNewSegmentName] = useState("");
  const [newSegmentContent, setNewSegmentContent] = useState("");

  const handleAddUnitClick = () => {
    if (courses.length === 0) {
      alert("You have to add a course first");
      return;
    }
    setIsAdding(true);
  };

  const handleAddSegment = () => {
    if (!newSegmentName.trim()) return;

    const newSegment: UnitSegment = {
      id: crypto.randomUUID(),
      name: newSegmentName,
      content: newSegmentContent,
    };

    setSegments([...segments, newSegment]);
    setNewSegmentName("");
    setNewSegmentContent("");
  };

  const handleRemoveSegment = (segmentId: string) => {
    setSegments(segments.filter((seg) => seg.id !== segmentId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.courseId) {
      alert("Please select a course");
      return;
    }

    const selectedCourse = courses.find(
      (course: Course) => course.id === formData.courseId
    );

    if (!selectedCourse) {
      alert("Selected course not found. Please try again.");
      return;
    }

    if (editingId) {
      setUnits(
        units.map((unit) =>
          unit.id === editingId
            ? {
                ...unit,
                ...formData,
                courseName: selectedCourse.title,
                segments,
                updatedAt: new Date().toISOString(),
              }
            : unit
        )
      );
      setEditingId(null);
    } else {
      const newUnit: Unit = {
        id: crypto.randomUUID(),
        ...formData,
        courseName: selectedCourse.title,
        segments,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setUnits([newUnit, ...units]);
    }

    setFormData({ name: "", topic: "", courseId: "" });
    setSegments([]);
    setIsAdding(false);
  };

  const handleEdit = (unit: Unit) => {
    setFormData({
      name: unit.name,
      topic: unit.topic,
      courseId: unit.courseId,
    });
    setSegments(unit.segments);
    setEditingId(unit.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setUnits(units.filter((unit) => unit.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: "", topic: "", courseId: "" });
    setSegments([]);
    setNewSegmentName("");
    setNewSegmentContent("");
  };

  const exportToDocx = async (unit: Unit) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "Unit Plan",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Unit Name: ", bold: true }),
              new TextRun(unit.name),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Topic: ", bold: true }),
              new TextRun(unit.topic),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Course: ", bold: true }),
              new TextRun(unit.courseName),
            ],
          }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Unit Segments",
            heading: HeadingLevel.HEADING_2,
          }),
          ...unit.segments.flatMap((segment, index) => [
            new Paragraph({
              children: [
                new TextRun({ text: `Segment ${index + 1}: ${segment.name}`, bold: true }),
              ],
            }),
            ...(segment.content ? [new Paragraph({ text: segment.content })] : []),
            new Paragraph({ text: "" }),
          ]),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `unit-${unit.name.replace(/\s+/g, '-')}.docx`);
  };

  const exportToTxt = (unit: Unit) => {
    let content = `
UNIT PLAN
=========

Unit Name: ${unit.name}
Topic: ${unit.topic}
Course: ${unit.courseName}

UNIT SEGMENTS
=============

`;

    unit.segments.forEach((segment, index) => {
      content += `\nSegment ${index + 1}: ${segment.name}\n`;
      if (segment.content) {
        content += `${segment.content}\n`;
      }
    });

    const blob = new Blob([content.trim()], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `unit-${unit.name.replace(/\s+/g, '-')}.txt`);
  };

  const exportToPdf = (unit: Unit) => {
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

    addText("Unit Plan", 18, true);
    addText(`Unit Name: ${unit.name}`, 12);
    addText(`Topic: ${unit.topic}`, 12);
    addText(`Course: ${unit.courseName}`, 12);
    yPos += 5;

    addText("Unit Segments", 14, true);
    unit.segments.forEach((segment, index) => {
      addText(`Segment ${index + 1}: ${segment.name}`, 12, true);
      if (segment.content) {
        addText(segment.content, 11);
      }
      yPos += 3;
    });

    doc.save(`unit-${unit.name.replace(/\s+/g, '-')}.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">Units</h1>
        <p className="text-gray-600">
          Manage multi-week units with multiple segments and components
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={handleAddUnitClick}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Unit
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Edit Unit" : "New Unit"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="courseId">Course *</Label>
                <Select
                  value={formData.courseId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, courseId: value })
                  }
                  required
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

              <div>
                <Label htmlFor="name">Unit Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g., Ancient Civilizations"
                  required
                />
              </div>

              <div>
                <Label htmlFor="topic">Topic</Label>
                <Input
                  id="topic"
                  value={formData.topic}
                  onChange={(e) =>
                    setFormData({ ...formData, topic: e.target.value })
                  }
                  placeholder="e.g., World History"
                  required
                />
              </div>

              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-[#1877f2] mb-4">
                  Unit Segments
                </h3>

                {segments.map((segment, index) => (
                  <Card key={segment.id} className="mb-3 bg-gray-50">
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-[#1877f2]">
                            Segment {index + 1}: {segment.name}
                          </h4>
                          {segment.content && (
                            <p className="text-sm text-gray-600 mt-1">
                              {segment.content}
                            </p>
                          )}
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveSegment(segment.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-blue-50">
                  <CardContent className="pt-4">
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="segmentName">Segment Name</Label>
                        <Input
                          id="segmentName"
                          value={newSegmentName}
                          onChange={(e) => setNewSegmentName(e.target.value)}
                          placeholder="e.g., Introduction to Egypt"
                        />
                      </div>
                      <div>
                        <Label htmlFor="segmentContent">
                          Segment Description (Optional)
                        </Label>
                        <Textarea
                          id="segmentContent"
                          value={newSegmentContent}
                          onChange={(e) =>
                            setNewSegmentContent(e.target.value)
                          }
                          placeholder="Brief description of this segment..."
                          className="min-h-[80px]"
                        />
                      </div>
                      <Button
                        type="button"
                        onClick={handleAddSegment}
                        variant="outline"
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add Segment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Update" : "Save"} Unit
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
        {units.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No units yet. Start by adding your first unit!
            </CardContent>
          </Card>
        ) : (
          units.map((unit) => (
            <Card key={unit.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-xl text-[#1877f2]">
                      {unit.name}
                    </CardTitle>
                    <p className="text-sm text-gray-600 mt-1">
                      Course: {unit.courseName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Topic: {unit.topic}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {unit.segments.length} segment
                      {unit.segments.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setExpandedUnitId(
                          expandedUnitId === unit.id ? null : unit.id
                        )
                      }
                    >
                      {expandedUnitId === unit.id ? "Collapse" : "Expand"}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(unit)}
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
                          <AlertDialogTitle>Delete Unit</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this unit? This
                            action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(unit.id)}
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
              {expandedUnitId === unit.id && (
                <CardContent>
                  <div className="space-y-3">
                    {unit.segments.length === 0 ? (
                      <p className="text-gray-500 text-sm">
                        No segments added yet
                      </p>
                    ) : (
                      unit.segments.map((segment, index) => (
                        <Card key={segment.id} className="bg-gray-50">
                          <CardContent className="pt-4">
                            <h4 className="font-semibold text-[#1877f2]">
                              Segment {index + 1}: {segment.name}
                            </h4>
                            {segment.content && (
                              <p className="text-sm text-gray-600 mt-2">
                                {segment.content}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t space-y-2">
                    <p className="text-sm font-semibold text-gray-700">Export as:</p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => exportToDocx(unit)}
                      >
                        <Download className="mr-1 h-3 w-3" />
                        .docx
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => exportToTxt(unit)}
                      >
                        <Download className="mr-1 h-3 w-3" />
                        .txt
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => exportToPdf(unit)}
                      >
                        <Download className="mr-1 h-3 w-3" />
                        .pdf
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Units;