import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Edit, Trash2, Target } from "lucide-react";
import { useLocalStorage, useCourses } from "@/hooks/useLocalStorage";
import type { SCO, Course } from "@/types";

const RAS = () => {
  const [scos, setScos] = useLocalStorage<SCO[]>("scos", []);
  const [courses] = useCourses();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSco, setEditingSco] = useState<SCO | null>(null);
  const [formData, setFormData] = useState({
    courseId: "",
    outcome: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedCourse = courses.find(c => c.id === formData.courseId);
    if (!selectedCourse) return;

    if (editingSco) {
      setScos(scos.map(sco => 
        sco.id === editingSco.id 
          ? { 
              ...sco, 
              ...formData,
              courseName: selectedCourse.title,
              updatedAt: new Date().toISOString() 
            }
          : sco
      ));
    } else {
      const newSco: SCO = {
        id: crypto.randomUUID(),
        ...formData,
        courseName: selectedCourse.title,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setScos([...scos, newSco]);
    }

    setIsDialogOpen(false);
    setEditingSco(null);
    setFormData({ courseId: "", outcome: "", notes: "" });
  };

  const handleEdit = (sco: SCO) => {
    setEditingSco(sco);
    setFormData({
      courseId: sco.courseId,
      outcome: sco.outcome,
      notes: sco.notes,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce RAS?")) {
      setScos(scos.filter(sco => sco.id !== id));
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1877F2]">Résultats d'Apprentissage Spécifiques (RAS)</h2>
          <p className="text-gray-600 mt-1">Suivre les résultats d'apprentissage par cours</p>
        </div>
        <Button
          onClick={() => {
            setEditingSco(null);
            setFormData({ courseId: "", outcome: "", notes: "" });
            setIsDialogOpen(true);
          }}
          className="bg-[#42B72A] hover:bg-[#36A420] text-white"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Ajouter RAS
        </Button>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Target className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun cours disponible</h3>
          <p className="mt-2 text-sm text-gray-500">Créez d'abord un cours pour ajouter des RAS.</p>
        </div>
      ) : scos.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Target className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-4 text-lg font-medium text-gray-900">Aucun RAS pour le moment</h3>
          <p className="mt-2 text-sm text-gray-500">Commencez à suivre les résultats d'apprentissage pour vos cours.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scos.map((sco) => (
            <Card key={sco.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Target className="mr-2 h-5 w-5 text-[#1877F2]" />
                    {sco.outcome.substring(0, 40)}...
                  </span>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(sco)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(sco.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>{sco.courseName}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2 font-semibold">Résultat:</p>
                <p className="text-sm text-gray-700 mb-3">{sco.outcome}</p>
                <p className="text-sm text-gray-600 mb-2 font-semibold">Notes:</p>
                <p className="text-sm text-gray-700 line-clamp-3">{sco.notes}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {sco.notes.split(/\s+/).length} mots
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingSco ? "Modifier" : "Ajouter"} Résultat d'Apprentissage Spécifique</DialogTitle>
            <DialogDescription>
              Suivre les résultats d'apprentissage pour vos cours
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="courseId">Cours *</Label>
                <Select
                  value={formData.courseId}
                  onValueChange={(value) => setFormData({ ...formData, courseId: value })}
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

              <div className="space-y-2">
                <Label htmlFor="outcome">Résultat d'Apprentissage Spécifique *</Label>
                <Input
                  id="outcome"
                  value={formData.outcome}
                  onChange={(e) => setFormData({ ...formData, outcome: e.target.value })}
                  placeholder="ex: Les élèves seront capables de..."
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (jusqu'à 500 mots)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => {
                    const words = e.target.value.split(/\s+/).filter(w => w.length > 0);
                    if (words.length <= 500) {
                      setFormData({ ...formData, notes: e.target.value });
                    }
                  }}
                  placeholder="Ajouter des notes détaillées sur ce résultat..."
                  rows={8}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500">
                  {formData.notes.split(/\s+/).filter(w => w.length > 0).length} / 500 mots
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsDialogOpen(false);
                  setEditingSco(null);
                  setFormData({ courseId: "", outcome: "", notes: "" });
                }}
              >
                Annuler
              </Button>
              <Button type="submit" className="bg-[#42B72A] hover:bg-[#36A420] text-white">
                {editingSco ? "Mettre à jour" : "Créer"} RAS
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RAS;