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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocalStorage, useSchools, useForms } from "@/hooks/useLocalStorage";
import {
  PlusCircle,
  Edit,
  Trash2,
  Users,
  Mic,
  Network,
  Monitor,
  Phone,
  Mail,
  Globe,
  MapPin,
  Calendar,
  Star,
  ExternalLink,
  FileText,
  Link,
  School as SchoolIcon,
} from "lucide-react";

interface CollaborationPartner {
  id: string;
  name: string;
  organization: string;
  role: string;
  email: string;
  phone?: string;
  expertise: string;
  collaborationType:
    | "research"
    | "curriculum"
    | "professional-development"
    | "mentoring"
    | "other";
  status: "active" | "inactive" | "pending";
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface Form {
  id: string;
  schoolId: string;
  schoolName: string;
  title: string;
  description: string;
  link: string;
  location: string;
  createdAt: string;
  updatedAt: string;
}

interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  principalName: string;
  website?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface GuestSpeaker {
  id: string;
  name: string;
  title: string;
  organization: string;
  email: string;
  phone?: string;
  website?: string;
  expertise: string[];
  topics: string[];
  availability: string;
  fee?: string;
  rating: number;
  pastEvents?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface NetworkContact {
  id: string;
  name: string;
  title: string;
  organization: string;
  email: string;
  phone?: string;
  linkedin?: string;
  location: string;
  relationship:
    | "colleague"
    | "mentor"
    | "mentee"
    | "peer"
    | "supervisor"
    | "other";
  meetingContext: string;
  lastContact?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface TechnologyResource {
  id: string;
  name: string;
  category: "software" | "hardware" | "platform" | "tool" | "app" | "website";
  description: string;
  url?: string;
  cost: "free" | "paid" | "freemium" | "subscription";
  rating: number;
  subjects: string[];
  gradeLevel: string;
  features: string[];
  pros?: string;
  cons?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

const TeacherResourcesFr = () => {
  const [collaborationPartners, setCollaborationPartners] = useLocalStorage<
    CollaborationPartner[]
  >("wtws-collaboration-partners", []);
  const [guestSpeakers, setGuestSpeakers] = useLocalStorage<GuestSpeaker[]>(
    "wtws-guest-speakers",
    [],
  );
  const [networkContacts, setNetworkContacts] = useLocalStorage<
    NetworkContact[]
  >("wtws-network-contacts", []);
  const [technologyResources, setTechnologyResources] = useLocalStorage<
    TechnologyResource[]
  >("wtws-technology-resources", []);
  const [schools] = useSchools();
  const [forms, setForms] = useForms();

  const [isCollaborationDialogOpen, setIsCollaborationDialogOpen] =
    useState(false);
  const [isSpeakerDialogOpen, setIsSpeakerDialogOpen] = useState(false);
  const [isNetworkDialogOpen, setIsNetworkDialogOpen] = useState(false);
  const [isTechnologyDialogOpen, setIsTechnologyDialogOpen] = useState(false);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);

  const [editingCollaboration, setEditingCollaboration] =
    useState<CollaborationPartner | null>(null);
  const [editingSpeaker, setEditingSpeaker] = useState<GuestSpeaker | null>(
    null,
  );
  const [editingNetwork, setEditingNetwork] = useState<NetworkContact | null>(
    null,
  );
  const [editingTechnology, setEditingTechnology] =
    useState<TechnologyResource | null>(null);
  const [editingForm, setEditingForm] = useState<Form | null>(null);

  const [collaborationFormData, setCollaborationFormData] = useState({
    name: "",
    organization: "",
    role: "",
    email: "",
    phone: "",
    expertise: "",
    collaborationType: "research" as const,
    status: "active" as const,
    notes: "",
  });

  const [speakerFormData, setSpeakerFormData] = useState({
    name: "",
    title: "",
    organization: "",
    email: "",
    phone: "",
    website: "",
    expertise: "",
    topics: "",
    availability: "",
    fee: "",
    rating: 5,
    pastEvents: "",
    notes: "",
  });

  const [networkFormData, setNetworkFormData] = useState({
    name: "",
    title: "",
    organization: "",
    email: "",
    phone: "",
    linkedin: "",
    location: "",
    relationship: "colleague" as const,
    meetingContext: "",
    lastContact: "",
    notes: "",
  });

  const [technologyFormData, setTechnologyFormData] = useState({
    name: "",
    category: "software" as const,
    description: "",
    url: "",
    cost: "free" as const,
    rating: 5,
    subjects: "",
    gradeLevel: "",
    features: "",
    pros: "",
    cons: "",
    notes: "",
  });

  const [formFormData, setFormFormData] = useState({
    schoolId: "",
    title: "",
    description: "",
    link: "",
    location: "",
  });

  const resetCollaborationForm = () => {
    setCollaborationFormData({
      name: "",
      organization: "",
      role: "",
      email: "",
      phone: "",
      expertise: "",
      collaborationType: "research",
      status: "active",
      notes: "",
    });
    setEditingCollaboration(null);
  };

  const resetSpeakerForm = () => {
    setSpeakerFormData({
      name: "",
      title: "",
      organization: "",
      email: "",
      phone: "",
      website: "",
      expertise: "",
      topics: "",
      availability: "",
      fee: "",
      rating: 5,
      pastEvents: "",
      notes: "",
    });
    setEditingSpeaker(null);
  };

  const resetNetworkForm = () => {
    setNetworkFormData({
      name: "",
      title: "",
      organization: "",
      email: "",
      phone: "",
      linkedin: "",
      location: "",
      relationship: "colleague",
      meetingContext: "",
      lastContact: "",
      notes: "",
    });
    setEditingNetwork(null);
  };

  const resetTechnologyForm = () => {
    setTechnologyFormData({
      name: "",
      category: "software",
      description: "",
      url: "",
      cost: "free",
      rating: 5,
      subjects: "",
      gradeLevel: "",
      features: "",
      pros: "",
      cons: "",
      notes: "",
    });
    setEditingTechnology(null);
  };

  const resetFormForm = () => {
    setFormFormData({
      schoolId: "",
      title: "",
      description: "",
      link: "",
      location: "",
    });
    setEditingForm(null);
  };

  const handleCollaborationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingCollaboration) {
      const updatedPartner: CollaborationPartner = {
        ...editingCollaboration,
        ...collaborationFormData,
        updatedAt: new Date().toISOString(),
      };
      setCollaborationPartners(
        collaborationPartners.map((partner) =>
          partner.id === editingCollaboration.id ? updatedPartner : partner,
        ),
      );
    } else {
      const newPartner: CollaborationPartner = {
        id: Date.now().toString(),
        ...collaborationFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCollaborationPartners([...collaborationPartners, newPartner]);
    }

    resetCollaborationForm();
    setIsCollaborationDialogOpen(false);
  };

  const handleSpeakerSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const expertiseArray = speakerFormData.expertise
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);
    const topicsArray = speakerFormData.topics
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);

    if (editingSpeaker) {
      const updatedSpeaker: GuestSpeaker = {
        ...editingSpeaker,
        ...speakerFormData,
        expertise: expertiseArray,
        topics: topicsArray,
        updatedAt: new Date().toISOString(),
      };
      setGuestSpeakers(
        guestSpeakers.map((speaker) =>
          speaker.id === editingSpeaker.id ? updatedSpeaker : speaker,
        ),
      );
    } else {
      const newSpeaker: GuestSpeaker = {
        id: Date.now().toString(),
        ...speakerFormData,
        expertise: expertiseArray,
        topics: topicsArray,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setGuestSpeakers([...guestSpeakers, newSpeaker]);
    }

    resetSpeakerForm();
    setIsSpeakerDialogOpen(false);
  };

  const handleNetworkSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingNetwork) {
      const updatedContact: NetworkContact = {
        ...editingNetwork,
        ...networkFormData,
        updatedAt: new Date().toISOString(),
      };
      setNetworkContacts(
        networkContacts.map((contact) =>
          contact.id === editingNetwork.id ? updatedContact : contact,
        ),
      );
    } else {
      const newContact: NetworkContact = {
        id: Date.now().toString(),
        ...networkFormData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setNetworkContacts([...networkContacts, newContact]);
    }

    resetNetworkForm();
    setIsNetworkDialogOpen(false);
  };

  const handleTechnologySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subjectsArray = technologyFormData.subjects
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);
    const featuresArray = technologyFormData.features
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s);

    if (editingTechnology) {
      const updatedResource: TechnologyResource = {
        ...editingTechnology,
        ...technologyFormData,
        subjects: subjectsArray,
        features: featuresArray,
        updatedAt: new Date().toISOString(),
      };
      setTechnologyResources(
        technologyResources.map((resource) =>
          resource.id === editingTechnology.id ? updatedResource : resource,
        ),
      );
    } else {
      const newResource: TechnologyResource = {
        id: Date.now().toString(),
        ...technologyFormData,
        subjects: subjectsArray,
        features: featuresArray,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setTechnologyResources([...technologyResources, newResource]);
    }

    resetTechnologyForm();
    setIsTechnologyDialogOpen(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedSchool = schools.find(
      (school: School) => school.id === formFormData.schoolId,
    );
    if (!selectedSchool) {
      alert("Veuillez sélectionner une école");
      return;
    }

    if (editingForm) {
      const updatedForm: Form = {
        ...editingForm,
        ...formFormData,
        schoolName: selectedSchool.name,
        updatedAt: new Date().toISOString(),
      };
      setForms(
        forms.map((form: Form) =>
          form.id === editingForm.id ? updatedForm : form,
        ),
      );
    } else {
      const newForm: Form = {
        id: Date.now().toString(),
        ...formFormData,
        schoolName: selectedSchool.name,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setForms([...forms, newForm]);
    }

    resetFormForm();
    setIsFormDialogOpen(false);
  };

  const handleEditCollaboration = (partner: CollaborationPartner) => {
    setEditingCollaboration(partner);
    setCollaborationFormData({
      name: partner.name,
      organization: partner.organization,
      role: partner.role,
      email: partner.email,
      phone: partner.phone || "",
      expertise: partner.expertise,
      collaborationType: partner.collaborationType,
      status: partner.status,
      notes: partner.notes || "",
    });
    setIsCollaborationDialogOpen(true);
  };

  const handleEditSpeaker = (speaker: GuestSpeaker) => {
    setEditingSpeaker(speaker);
    setSpeakerFormData({
      name: speaker.name,
      title: speaker.title,
      organization: speaker.organization,
      email: speaker.email,
      phone: speaker.phone || "",
      website: speaker.website || "",
      expertise: speaker.expertise.join(", "),
      topics: speaker.topics.join(", "),
      availability: speaker.availability,
      fee: speaker.fee || "",
      rating: speaker.rating,
      pastEvents: speaker.pastEvents || "",
      notes: speaker.notes || "",
    });
    setIsSpeakerDialogOpen(true);
  };

  const handleEditNetwork = (contact: NetworkContact) => {
    setEditingNetwork(contact);
    setNetworkFormData({
      name: contact.name,
      title: contact.title,
      organization: contact.organization,
      email: contact.email,
      phone: contact.phone || "",
      linkedin: contact.linkedin || "",
      location: contact.location,
      relationship: contact.relationship,
      meetingContext: contact.meetingContext,
      lastContact: contact.lastContact || "",
      notes: contact.notes || "",
    });
    setIsNetworkDialogOpen(true);
  };

  const handleEditTechnology = (resource: TechnologyResource) => {
    setEditingTechnology(resource);
    setTechnologyFormData({
      name: resource.name,
      category: resource.category,
      description: resource.description,
      url: resource.url || "",
      cost: resource.cost,
      rating: resource.rating,
      subjects: resource.subjects.join(", "),
      gradeLevel: resource.gradeLevel,
      features: resource.features.join(", "),
      pros: resource.pros || "",
      cons: resource.cons || "",
      notes: resource.notes || "",
    });
    setIsTechnologyDialogOpen(true);
  };

  const handleEditForm = (form: Form) => {
    setEditingForm(form);
    setFormFormData({
      schoolId: form.schoolId,
      title: form.title,
      description: form.description,
      link: form.link,
      location: form.location,
    });
    setIsFormDialogOpen(true);
  };

  const handleFormInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormFormData({
      ...formFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleDeleteCollaboration = (id: string) => {
    if (
      confirm("Êtes-vous sûr de vouloir supprimer ce partenaire de collaboration?")
    ) {
      setCollaborationPartners(
        collaborationPartners.filter((partner) => partner.id !== id),
      );
    }
  };

  const handleDeleteForm = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce formulaire?")) {
      setForms(forms.filter((form: Form) => form.id !== id));
    }
  };

  const handleDeleteSpeaker = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce conférencier invité?")) {
      setGuestSpeakers(guestSpeakers.filter((speaker) => speaker.id !== id));
    }
  };

  const handleDeleteNetwork = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce contact réseau?")) {
      setNetworkContacts(
        networkContacts.filter((contact) => contact.id !== id),
      );
    }
  };

  const handleDeleteTechnology = (id: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette ressource technologique?")) {
      setTechnologyResources(
        technologyResources.filter((resource) => resource.id !== id),
      );
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
          Ressources pour Enseignants
        </h1>
        <p className="text-gray-600">
          Gérez votre réseau professionnel, partenaires de collaboration et outils pédagogiques
        </p>
      </div>

      <Tabs defaultValue="collaboration" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
          <TabsTrigger value="speakers">Conférenciers Invités</TabsTrigger>
          <TabsTrigger value="network">Réseau</TabsTrigger>
          <TabsTrigger value="technology">Technologie</TabsTrigger>
          <TabsTrigger value="forms">Formulaires</TabsTrigger>
        </TabsList>

        <TabsContent value="collaboration" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Partenaires de Collaboration
            </h2>
            <Dialog
              open={isCollaborationDialogOpen}
              onOpenChange={setIsCollaborationDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetCollaborationForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter un Partenaire
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingCollaboration
                      ? "Modifier le Partenaire de Collaboration"
                      : "Ajouter un Nouveau Partenaire de Collaboration"}
                  </DialogTitle>
                  <DialogDescription>
                    Gérez vos relations de collaboration professionnelle
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCollaborationSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="collaborationName">Nom *</Label>
                        <Input
                          id="collaborationName"
                          value={collaborationFormData.name}
                          onChange={(e) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          placeholder="Dr. Jane Smith"
                        />
                      </div>
                      <div>
                        <Label htmlFor="collaborationOrganization">
                          Organisation *
                        </Label>
                        <Input
                          id="collaborationOrganization"
                          value={collaborationFormData.organization}
                          onChange={(e) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              organization: e.target.value,
                            })
                          }
                          required
                          placeholder="Université d'Éducation"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="collaborationRole">Rôle *</Label>
                        <Input
                          id="collaborationRole"
                          value={collaborationFormData.role}
                          onChange={(e) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              role: e.target.value,
                            })
                          }
                          required
                          placeholder="Professeur d'Éducation"
                        />
                      </div>
                      <div>
                        <Label htmlFor="collaborationType">
                          Type de Collaboration *
                        </Label>
                        <Select
                          value={collaborationFormData.collaborationType}
                          onValueChange={(value: any) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              collaborationType: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="research">Recherche</SelectItem>
                            <SelectItem value="curriculum">
                              Développement de Curriculum
                            </SelectItem>
                            <SelectItem value="professional-development">
                              Développement Professionnel
                            </SelectItem>
                            <SelectItem value="mentoring">Mentorat</SelectItem>
                            <SelectItem value="other">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="collaborationEmail">Email *</Label>
                        <Input
                          id="collaborationEmail"
                          type="email"
                          value={collaborationFormData.email}
                          onChange={(e) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              email: e.target.value,
                            })
                          }
                          required
                          placeholder="jane.smith@universite.edu"
                        />
                      </div>
                      <div>
                        <Label htmlFor="collaborationPhone">Téléphone</Label>
                        <Input
                          id="collaborationPhone"
                          value={collaborationFormData.phone}
                          onChange={(e) =>
                            setCollaborationFormData({
                              ...collaborationFormData,
                              phone: e.target.value,
                            })
                          }
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="collaborationExpertise">
                        Expertise *
                      </Label>
                      <Input
                        id="collaborationExpertise"
                        value={collaborationFormData.expertise}
                        onChange={(e) =>
                          setCollaborationFormData({
                            ...collaborationFormData,
                            expertise: e.target.value,
                          })
                        }
                        required
                        placeholder="Technologie Éducative, Éducation STEM"
                      />
                    </div>
                    <div>
                      <Label htmlFor="collaborationStatus">Statut</Label>
                      <Select
                        value={collaborationFormData.status}
                        onValueChange={(value: any) =>
                          setCollaborationFormData({
                            ...collaborationFormData,
                            status: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="active">Actif</SelectItem>
                          <SelectItem value="inactive">Inactif</SelectItem>
                          <SelectItem value="pending">En Attente</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="collaborationNotes">Notes</Label>
                      <Textarea
                        id="collaborationNotes"
                        value={collaborationFormData.notes}
                        onChange={(e) =>
                          setCollaborationFormData({
                            ...collaborationFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Notes supplémentaires sur cette collaboration..."
                        rows={3}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsCollaborationDialogOpen(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingCollaboration ? "Mettre à Jour" : "Ajouter"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {collaborationPartners.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Users className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun partenaire de collaboration pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Commencez à construire votre réseau de collaboration professionnelle
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsCollaborationDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Ajouter Votre Premier Partenaire
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {collaborationPartners.map((partner) => (
                <Card
                  key={partner.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Users className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {partner.name}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditCollaboration(partner)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCollaboration(partner.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {partner.role} à {partner.organization}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-gray-400" />
                        <span>{partner.email}</span>
                      </div>
                      {partner.phone && (
                        <div className="flex items-center">
                          <Phone className="mr-2 h-4 w-4 text-gray-400" />
                          <span>{partner.phone}</span>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Expertise:</span>{" "}
                        {partner.expertise}
                      </div>
                      <div>
                        <span className="font-medium">Type:</span>{" "}
                        {partner.collaborationType === 'research' ? 'Recherche' :
                         partner.collaborationType === 'curriculum' ? 'Développement de Curriculum' :
                         partner.collaborationType === 'professional-development' ? 'Développement Professionnel' :
                         partner.collaborationType === 'mentoring' ? 'Mentorat' : 'Autre'}
                      </div>
                      <div>
                        <span
                          className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                            partner.status === "active"
                              ? "bg-green-100 text-green-800"
                              : partner.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {partner.status === 'active' ? 'ACTIF' : partner.status === 'pending' ? 'EN ATTENTE' : 'INACTIF'}
                        </span>
                      </div>
                      {partner.notes && (
                        <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                          {partner.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Keep similar structure for other tabs with French translations */}
        <TabsContent value="speakers" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Conférenciers Invités
            </h2>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsSpeakerDialogOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter un Conférencier
            </Button>
          </div>
          {guestSpeakers.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Mic className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun conférencier invité pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Construisez votre base de données de conférenciers invités
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        <TabsContent value="network" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Réseau Professionnel
            </h2>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsNetworkDialogOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter un Contact
            </Button>
          </div>
          {networkContacts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Network className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun contact réseau pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Commencez à construire votre réseau professionnel
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        <TabsContent value="technology" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Ressources Technologiques
            </h2>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsTechnologyDialogOpen(true)}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter une Ressource
            </Button>
          </div>
          {technologyResources.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Monitor className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucune ressource technologique pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Construisez votre boîte à outils technologique éducative
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        <TabsContent value="forms" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Formulaires Scolaires
            </h2>
            <Button
              className="bg-[#42B72A] hover:bg-[#36A420] text-white"
              onClick={() => setIsFormDialogOpen(true)}
              disabled={schools.length === 0}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Ajouter un Formulaire
            </Button>
          </div>
          {schools.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <SchoolIcon className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucune école disponible
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Vous devez ajouter au moins une école avant d'ajouter des formulaires
                </p>
              </CardContent>
            </Card>
          ) : forms.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun formulaire pour le moment
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Commencez par ajouter votre premier formulaire
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherResourcesFr;