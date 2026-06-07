import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { SELLesson } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Heart, Download } from "lucide-react";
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

const SELLessons = () => {
  const [selLessons, setSELLessons] = useLocalStorage<SELLesson[]>(
    "selLessons",
    []
  );
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    topic: "",
    content: "",
  });

  const wordCount = formData.content.trim().split(/\s+/).filter(Boolean).length;
  const maxWords = 1500;

  const exportToDocx = async (lesson: any) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "SEL Lesson",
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
              new TextRun({ text: "Topic: ", bold: true }),
              new TextRun(lesson.topic),
            ],
          }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Content",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: lesson.content || "" }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `sel-lesson-${lesson.date}.docx`);
  };

  const exportToTxt = (lesson: any) => {
    const content = `
SEL LESSON
==========

Date: ${new Date(lesson.date).toLocaleDateString()}
Topic: ${lesson.topic}

CONTENT
${lesson.content || ""}
    `.trim();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `sel-lesson-${lesson.date}.txt`);
  };

  const exportToPdf = (lesson: any) => {
    const doc = new jsPDF();
    let yPos = 20;

    doc.setFontSize(18);
    doc.text("SEL Lesson", 20, yPos);
    yPos += 15;

    doc.setFontSize(12);
    doc.text(`Date: ${new Date(lesson.date).toLocaleDateString()}`, 20, yPos);
    yPos += 8;
    doc.text(`Topic: ${lesson.topic}`, 20, yPos);
    yPos += 15;

    doc.setFontSize(14);
    doc.text("Content", 20, yPos);
    yPos += 8;
    doc.setFontSize(11);
    const contentLines = doc.splitTextToSize(lesson.content || "", 170);
    doc.text(contentLines, 20, yPos);

    doc.save(`sel-lesson-${lesson.date}.pdf`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (wordCount > maxWords) {
      alert(`Please limit your lesson note to ${maxWords} words.`);
      return;
    }

    if (editingId) {
      setSELLessons(
        selLessons.map((lesson) =>
          lesson.id === editingId
            ? {
                ...lesson,
                ...formData,
                wordCount,
                updatedAt: new Date().toISOString(),
              }
            : lesson
        )
      );
      setEditingId(null);
    } else {
      const newLesson: SELLesson = {
        id: crypto.randomUUID(),
        ...formData,
        wordCount,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSELLessons([newLesson, ...selLessons]);
    }

    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      content: "",
    });
    setIsAdding(false);
  };

  const handleEdit = (lesson: SELLesson) => {
    setFormData({
      date: lesson.date,
      topic: lesson.topic,
      content: lesson.content,
    });
    setEditingId(lesson.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setSELLessons(selLessons.filter((lesson) => lesson.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      content: "",
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">
          SEL Lessons
        </h1>
        <p className="text-gray-600">
          Social Emotional Learning - Building skills for life success
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New SEL Lesson Note
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Edit SEL Lesson Note" : "New SEL Lesson Note"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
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
                  placeholder="What SEL topic did you cover?"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="content">Lesson Notes</Label>
                  <span
                    className={`text-sm ${
                      wordCount > maxWords ? "text-red-500" : "text-gray-500"
                    }`}
                  >
                    {wordCount} / {maxWords} words
                  </span>
                </div>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Write your SEL lesson notes here... (up to 1500 words)"
                  className="min-h-[300px]"
                  required
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                  disabled={wordCount > maxWords}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Update" : "Save"} Lesson Note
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
        {selLessons.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No SEL lesson notes yet. Start by adding your first lesson note!
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {selLessons.map((lesson) => (
              <Card key={lesson.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Heart className="mr-2 h-5 w-5 text-[#1877F2]" />
                      {lesson.topic}
                    </span>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(lesson)}
                      >
                        <Edit2 className="h-4 w-4" />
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
                  <CardDescription>
                    {new Date(lesson.date).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 line-clamp-3">
                    {lesson.content}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {lesson.wordCount} words
                  </p>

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
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SELLessons;