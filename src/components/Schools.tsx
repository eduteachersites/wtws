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

const Schools = () => {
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
      // Update existing school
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
      // Create new school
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
    if (confirm("Are you sure you want to delete this school?")) {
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
            Schools Management
          </h1>
          <p className="text-gray-600">Manage your teaching institutions</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => resetForm()}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add School
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>
                {editingSchool ? "Edit School" : "Add New School"}
              </DialogTitle>
              <DialogDescription>
                {editingSchool
                  ? "Update school information"
                  : "Enter the details for the new school"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="name">School Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Lincoln High School"
                  />
                </div>
                <div>
                  <Label htmlFor="principalName">Principal Name *</Label>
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
                  <Label htmlFor="practicumTeacher">Practicum Teacher (Optional)</Label>
                  <Input
                    id="practicumTeacher"
                    name="practicumTeacher"
                    value={formData.practicumTeacher}
                    onChange={handleInputChange}
                    placeholder="Ms. Sarah Johnson"
                  />
                </div>
                <div>
                  <Label htmlFor="practicumSupervisor">Practicum Supervisor (Optional)</Label>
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
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                >
                  {editingSchool ? "Update School" : "Add School"}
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
                No schools yet
              </h3>
              <p className="text-gray-500 text-center mb-4">
                Get started by adding your first school
              </p>
              <Button
                className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                onClick={() => setIsDialogOpen(true)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Your First School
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
                    Principal: {school.principalName}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="text-xs text-gray-500">
                  Created: {new Date(school.createdAt).toLocaleDateString()}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Schools;