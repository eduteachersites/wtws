import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Reflection } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Download } from "lucide-react";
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
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const Reflections = () => {
  const [reflections, setReflections] = useLocalStorage<Reflection[]>(
    "reflections",
    []
  );
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    topic: "",
    content: "",
  });
  const [viewItem, setViewItem] = useState<Reflection | null>(null);

  const wordCount = formData.content.trim().split(/\s+/).filter(Boolean).length;
  const maxWords = 1500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (wordCount > maxWords) {
      alert(`Please limit your reflection to ${maxWords} words.`);
      return;
    }

    if (editingId) {
      setReflections(
        reflections.map((reflection) =>
          reflection.id === editingId
            ? {
                ...reflection,
                ...formData,
                wordCount,
                updatedAt: new Date().toISOString(),
              }
            : reflection
        )
      );
      setEditingId(null);
    } else {
      const newReflection: Reflection = {
        id: crypto.randomUUID(),
        ...formData,
        wordCount,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setReflections([newReflection, ...reflections]);
    }

    setFormData({
      date: new Date().toISOString().split("T")[0],
      topic: "",
      content: "",
    });
    setIsAdding(false);
  };

  const handleEdit = (reflection: Reflection) => {
    setFormData({
      date: reflection.date,
      topic: reflection.topic,
      content: reflection.content,
    });
    setEditingId(reflection.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setReflections(reflections.filter((reflection) => reflection.id !== id));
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

  const exportToDocx = async (reflection: Reflection) => {
    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: "Teacher Reflection",
            heading: HeadingLevel.HEADING_1,
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Date: ", bold: true }),
              new TextRun(new Date(reflection.date).toLocaleDateString()),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Topic: ", bold: true }),
              new TextRun(reflection.topic),
            ],
          }),
          new Paragraph({ text: "" }),
          new Paragraph({
            text: "Reflection",
            heading: HeadingLevel.HEADING_2,
          }),
          new Paragraph({ text: reflection.content }),
          new Paragraph({ text: "" }),
          new Paragraph({
            children: [
              new TextRun({ text: `Word Count: ${reflection.wordCount}`, italics: true }),
            ],
          }),
        ],
      }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, `reflection-${reflection.date}.docx`);
  };

  const exportToTxt = (reflection: Reflection) => {
    const content = `
TEACHER REFLECTION
==================

Date: ${new Date(reflection.date).toLocaleDateString()}
Topic: ${reflection.topic}

REFLECTION
----------
${reflection.content}

Word Count: ${reflection.wordCount}
`;

    const blob = new Blob([content.trim()], { type: "text/plain;charset=utf-8" });
    saveAs(blob, `reflection-${reflection.date}.txt`);
  };

  const exportToPdf = (reflection: Reflection) => {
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

    addText("Teacher Reflection", 18, true);
    addText(`Date: ${new Date(reflection.date).toLocaleDateString()}`, 12);
    addText(`Topic: ${reflection.topic}`, 12);
    yPos += 5;

    addText("Reflection", 14, true);
    addText(reflection.content, 11);
    yPos += 5;

    doc.setFontSize(10);
    doc.setFont(undefined, 'italic');
    doc.text(`Word Count: ${reflection.wordCount}`, 20, yPos);

    doc.save(`reflection-${reflection.date}.pdf`);
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877f2] mb-2">
          Teacher Reflections
        </h1>
        <p className="text-gray-600">
          Record your thoughts, learnings, and experiences as an educator
        </p>
      </div>

      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Reflection
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Edit Reflection" : "New Reflection"}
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
                  placeholder="What is this reflection about?"
                  required
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label htmlFor="content">Reflection</Label>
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
                  placeholder="Write your reflection here... (up to 1500 words)"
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
                  {editingId ? "Update" : "Save"} Reflection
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
        {reflections.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No reflections yet. Start by adding your first reflection!
            </CardContent>
          </Card>
        ) : (
          reflections.map((reflection) => (
            <Card key={reflection.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-[#1877f2]">
                      {reflection.topic}
                    </CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(reflection.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setViewItem(reflection)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(reflection)}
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
                          <AlertDialogTitle>Delete Reflection</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this reflection?
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(reflection.id)}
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
                <p className="text-sm text-gray-500">{reflection.wordCount} words</p>

                <div className="mt-4 pt-4 border-t space-y-2">
                  <p className="text-sm font-semibold text-gray-700">Export as:</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToDocx(reflection)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .docx
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToTxt(reflection)}
                    >
                      <Download className="mr-1 h-3 w-3" />
                      .txt
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => exportToPdf(reflection)}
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

      {/* View dialog for full content */}
      <Dialog open={!!viewItem} onOpenChange={(o) => { if (!o) setViewItem(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{viewItem?.topic}</DialogTitle>
          </DialogHeader>
          <div className="text-sm text-gray-600 mb-2">{viewItem ? new Date(viewItem.date).toLocaleDateString() : ''}</div>
          <div className="whitespace-pre-wrap text-blue-950">{viewItem?.content}</div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Reflections;