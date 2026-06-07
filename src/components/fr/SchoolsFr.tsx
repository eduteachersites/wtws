import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { School } from "@/types";
import { useSchools } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  School as SchoolIcon,
  User,
} from "lucide-react";

const SchoolsFr = () => {
  const [schools, setSchools] = useSchools();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingSchool, setEditingSchool] = useState<School | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    principalName: "",
    practicumTeacher: "",
    practicumSupervisor: "",
  });

  const resetForm = () => {
    setFormData({
      name: "",
      principalName: "",
      practicumTeacher: "",
      practicumSupervisor: "",
    });
    setEditingSchool(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingSchool) {
      const updatedSchool: School = {
        ...editingSchool,
        ...formData,
        updatedAt: new Date().toISOString(),
      };
      setSchools(
        schools.map((school: School) =>
          school.id === editingSchool.id ? updatedSchool : school,
        ),
      );
    } else {
      const newSchool: School = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSchools([...schools, newSchool]);
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (school: School) => {
    setEditingSchool(school);
    setFormData({
      name: school.name,
      principalName: school.principalName,
      practicumTeacher: school.practicumTeacher || "",
      practicumSupervisor: school.practicumSupervisor || "",
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette école?")) {
      setSchools(schools.filter((school: School) => school.id !== id));
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
            Gestion des Écoles
          </h1>
          <p className="text-gray-600">Gérez vos établissements d'enseignement</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => resetForm()}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter une École
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingSchool ? "Modifier l'École" : "Ajouter une Nouvelle École"}
              </DialogTitle>
              <DialogDescription>
                {editingSchool
                  ? "Mettre à jour les informations de l'école"
                  : "Entrez les détails de la nouvelle école"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="name">Nom de l'École *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="École Secondaire Lincoln"
                  />
                </div>
                <div>
                  <Label htmlFor="principalName">Nom du Directeur *</Label>
                  <Input
                    id="principalName"
                    name="principalName"
                    value={formData.principalName}
                    onChange={handleInputChange}
                    required
                    placeholder="Dr. Jane Smith"
                  />
                </div>
                <div>
                  <Label htmlFor="practicumTeacher">Enseignant de Stage (Optionnel)</Label>
                  <Input
                    id="practicumTeacher"
                    name="practicumTeacher"
                    value={formData.practicumTeacher}
                    onChange={handleInputChange}
                    placeholder="Mme Sarah Johnson"
                  />
                </div>
                <div>
                  <Label htmlFor="practicumSupervisor">Superviseur de Stage (Optionnel)</Label>
                  <Input
                    id="practicumSupervisor"
                    name="practicumSupervisor"
                    value={formData.practicumSupervisor}
                    onChange={handleInputChange}
                    placeholder="Dr. Michael Brown"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  {editingSchool ? "Mettre à Jour l'École" : "Ajouter l'École"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-6">
        {schools.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <SchoolIcon className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Aucune école pour le moment
              </h3>
              <p className="text-gray-500 text-center mb-4">
                Commencez par ajouter votre première école
              </p>
              <Button
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={() => setIsDialogOpen(true)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter Votre Première École
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {schools.map((school: School) => (
              <Card
                key={school.id}
                className="hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <SchoolIcon className="mr-2 h-5 w-5 text-[#1877F2]" />
                      {school.name}
                    </span>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(school)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(school.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription className="flex items-center">
                    <User className="mr-1 h-4 w-4" />
                    Directeur: {school.principalName}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="text-xs text-gray-500">
                  Créé: {new Date(school.createdAt).toLocaleDateString('fr-FR')}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolsFr;
