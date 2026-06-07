import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCommunications } from "@/hooks/useLocalStorage";
import { Communication } from "@/types";
import {
  Plus,
  Phone,
  Mail,
  User,
  Video,
  MessageSquare,
  FileText,
} from "lucide-react";

const CommunicationsFr = () => {
  const [communications, setCommunications] = useCommunications();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCommunication, setEditingCommunication] =
    useState<Communication | null>(null);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    type: "" as Communication["type"],
    contactType: "" as Communication["contactType"],
    contactName: "",
    studentId: "",
    studentName: "",
    subject: "",
    summary: "",
    outcome: "",
    followUp: "",
  });

  const resetForm = () => {
    setFormData({
      date: new Date().toISOString().split("T")[0],
      type: "" as Communication["type"],
      contactType: "" as Communication["contactType"],
      contactName: "",
      studentId: "",
      studentName: "",
      subject: "",
      summary: "",
      outcome: "",
      followUp: "",
    });
    setEditingCommunication(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.type ||
      !formData.contactType ||
      !formData.contactName ||
      !formData.subject ||
      !formData.summary
    ) {
      alert("Veuillez remplir tous les champs obligatoires");
      return;
    }

    const communicationData: Communication = {
      id: editingCommunication?.id || Date.now().toString(),
      date: formData.date,
      type: formData.type,
      contactType: formData.contactType,
      contactName: formData.contactName,
      studentId: formData.studentId || undefined,
      studentName: formData.studentName,
      subject: formData.subject,
      summary: formData.summary,
      outcome: formData.outcome,
      followUp: formData.followUp,
      createdAt: editingCommunication?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      if (editingCommunication) {
        setCommunications(
          communications.map((c: Communication) =>
            c.id === editingCommunication.id ? communicationData : c,
          ),
        );
      } else {
        setCommunications([...communications, communicationData]);
      }

      resetForm();
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      alert("Erreur lors de l'enregistrement. Veuillez réessayer.");
    }
  };

  const handleEdit = (communication: Communication) => {
    setFormData({
      date: communication.date,
      type: communication.type,
      contactType: communication.contactType,
      contactName: communication.contactName,
      studentId: communication.studentId || "",
      studentName: communication.studentName || "",
      subject: communication.subject,
      summary: communication.summary,
      outcome: communication.outcome || "",
      followUp: communication.followUp || "",
    });
    setEditingCommunication(communication);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setCommunications(communications.filter((c: Communication) => c.id !== id));
  };

  const getTypeIcon = (type: Communication["type"]) => {
    switch (type) {
      case "email":
        return <Mail className="w-4 h-4" />;
      case "phone":
        return <Phone className="w-4 h-4" />;
      case "video-call":
        return <Video className="w-4 h-4" />;
      case "text":
        return <MessageSquare className="w-4 h-4" />;
      case "letter":
        return <FileText className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: Communication["type"]) => {
    const labels = {
      "email": "Courriel",
      "phone": "Appel Téléphonique",
      "in-person": "Rencontre en Personne",
      "text": "Message Texte",
      "video-call": "Appel Vidéo",
      "letter": "Lettre Écrite",
    };
    return labels[type] || type;
  };

  const getContactTypeLabel = (type: Communication["contactType"]) => {
    const labels = {
      "parent": "Parent",
      "student": "Étudiant",
      "guardian": "Tuteur",
      "family": "Membre de la Famille",
    };
    return labels[type] || type;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#1877F2]">Communications</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => resetForm()}
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter une Communication
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingCommunication
                  ? "Modifier la Communication"
                  : "Ajouter une Nouvelle Communication"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Type de Communication *
                  </label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: Communication["type"]) =>
                      setFormData({ ...formData, type: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner le type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">📧 Courriel</SelectItem>
                      <SelectItem value="phone">📞 Appel Téléphonique</SelectItem>
                      <SelectItem value="in-person">
                        👥 Rencontre en Personne
                      </SelectItem>
                      <SelectItem value="text">💬 Message Texte</SelectItem>
                      <SelectItem value="video-call">📹 Appel Vidéo</SelectItem>
                      <SelectItem value="letter">📄 Lettre Écrite</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Type de Contact *
                  </label>
                  <Select
                    value={formData.contactType}
                    onValueChange={(value: Communication["contactType"]) =>
                      setFormData({ ...formData, contactType: value })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Avec qui communiquez-vous?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parent">👨‍👩‍👧‍👦 Parent</SelectItem>
                      <SelectItem value="student">🎓 Étudiant</SelectItem>
                      <SelectItem value="guardian">🛡️ Tuteur</SelectItem>
                      <SelectItem value="family">👪 Membre de la Famille</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nom du Contact *
                  </label>
                  <Input
                    value={formData.contactName}
                    onChange={(e) =>
                      setFormData({ ...formData, contactName: e.target.value })
                    }
                    placeholder="Entrez le nom complet"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Nom de l'Étudiant (Optionnel)
                  </label>
                  <Input
                    value={formData.studentName}
                    onChange={(e) =>
                      setFormData({ ...formData, studentName: e.target.value })
                    }
                    placeholder="Nom de l'étudiant si applicable"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Sujet *
                  </label>
                  <Input
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="Bref sujet de la communication"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Notes/Résumé de la Communication *
                </label>
                <Textarea
                  value={formData.summary}
                  onChange={(e) =>
                    setFormData({ ...formData, summary: e.target.value })
                  }
                  placeholder="Notes détaillées sur ce qui a été discuté, partagé ou communiqué..."
                  rows={4}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Résultat (Optionnel)
                </label>
                <Textarea
                  value={formData.outcome}
                  onChange={(e) =>
                    setFormData({ ...formData, outcome: e.target.value })
                  }
                  placeholder="Quel a été le résultat?"
                  rows={2}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Suivi Requis (Optionnel)
                </label>
                <Textarea
                  value={formData.followUp}
                  onChange={(e) =>
                    setFormData({ ...formData, followUp: e.target.value })
                  }
                  placeholder="Actions de suivi nécessaires?"
                  rows={2}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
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
                  {editingCommunication ? "Mettre à Jour" : "Ajouter"} la Communication
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-4">
        {communications.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-gray-500 mb-4">
                Aucune communication enregistrée pour le moment.
              </p>
              <p className="text-sm text-gray-400">
                Commencez à suivre vos communications avec les parents et les étudiants.
              </p>
            </CardContent>
          </Card>
        ) : (
          communications
            .sort(
              (a: Communication, b: Communication) =>
                new Date(b.date).getTime() - new Date(a.date).getTime(),
            )
            .map((communication: Communication) => (
              <Card key={communication.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(communication.type)}
                      <CardTitle className="text-lg">
                        {communication.subject}
                      </CardTitle>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(communication)}
                      >
                        Modifier
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(communication.id)}
                      >
                        Supprimer
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>
                      📅 {new Date(communication.date).toLocaleDateString('fr-FR')}
                    </span>
                    <span>
                      👤 {communication.contactName} (
                      {getContactTypeLabel(communication.contactType)})
                    </span>
                    <span>
                      {communication.type === "email" && "📧"}
                      {communication.type === "phone" && "📞"}
                      {communication.type === "in-person" && "👥"}
                      {communication.type === "text" && "💬"}
                      {communication.type === "video-call" && "📹"}
                      {communication.type === "letter" && "📄"}{" "}
                      {getTypeLabel(communication.type)}
                    </span>
                    {communication.studentName && (
                      <span>🎓 {communication.studentName}</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-sm text-gray-700 mb-1">
                        Résumé:
                      </h4>
                      <p className="text-gray-600">{communication.summary}</p>
                    </div>
                    {communication.outcome && (
                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-1">
                          Résultat:
                        </h4>
                        <p className="text-gray-600">{communication.outcome}</p>
                      </div>
                    )}
                    {communication.followUp && (
                      <div>
                        <h4 className="font-medium text-sm text-gray-700 mb-1">
                          Suivi:
                        </h4>
                        <p className="text-gray-600">
                          {communication.followUp}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
        )}
      </div>
    </div>
  );
};

export default CommunicationsFr;
