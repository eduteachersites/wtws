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

const TeacherResources = () => {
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
      alert("Please select a school");
      return;
    }

    if (editingForm) {
      // Update existing form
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
      // Create new form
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
      confirm("Are you sure you want to delete this collaboration partner?")
    ) {
      setCollaborationPartners(
        collaborationPartners.filter((partner) => partner.id !== id),
      );
    }
  };

  const handleDeleteForm = (id: string) => {
    if (confirm("Are you sure you want to delete this form?")) {
      setForms(forms.filter((form: Form) => form.id !== id));
    }
  };

  const handleDeleteSpeaker = (id: string) => {
    if (confirm("Are you sure you want to delete this guest speaker?")) {
      setGuestSpeakers(guestSpeakers.filter((speaker) => speaker.id !== id));
    }
  };

  const handleDeleteNetwork = (id: string) => {
    if (confirm("Are you sure you want to delete this network contact?")) {
      setNetworkContacts(
        networkContacts.filter((contact) => contact.id !== id),
      );
    }
  };

  const handleDeleteTechnology = (id: string) => {
    if (confirm("Are you sure you want to delete this technology resource?")) {
      setTechnologyResources(
        technologyResources.filter((resource) => resource.id !== id),
      );
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
          Teacher Resources
        </h1>
        <p className="text-gray-600">
          Manage your professional network, collaboration partners, and teaching
          tools
        </p>
      </div>

      <Tabs defaultValue="collaboration" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
          <TabsTrigger value="speakers">Guest Speakers</TabsTrigger>
          <TabsTrigger value="network">Network</TabsTrigger>
          <TabsTrigger value="technology">Technology</TabsTrigger>
          <TabsTrigger value="forms">Forms</TabsTrigger>
        </TabsList>

        <TabsContent value="collaboration" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Collaboration Partners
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
                  Add Partner
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingCollaboration
                      ? "Edit Collaboration Partner"
                      : "Add New Collaboration Partner"}
                  </DialogTitle>
                  <DialogDescription>
                    Manage your professional collaboration relationships
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleCollaborationSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="collaborationName">Name *</Label>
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
                          Organization *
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
                          placeholder="University of Education"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="collaborationRole">Role *</Label>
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
                          placeholder="Professor of Education"
                        />
                      </div>
                      <div>
                        <Label htmlFor="collaborationType">
                          Collaboration Type *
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
                            <SelectItem value="research">Research</SelectItem>
                            <SelectItem value="curriculum">
                              Curriculum Development
                            </SelectItem>
                            <SelectItem value="professional-development">
                              Professional Development
                            </SelectItem>
                            <SelectItem value="mentoring">Mentoring</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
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
                          placeholder="jane.smith@university.edu"
                        />
                      </div>
                      <div>
                        <Label htmlFor="collaborationPhone">Phone</Label>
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
                        placeholder="Educational Technology, STEM Education"
                      />
                    </div>
                    <div>
                      <Label htmlFor="collaborationStatus">Status</Label>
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
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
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
                        placeholder="Additional notes about this collaboration..."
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
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingCollaboration ? "Update Partner" : "Add Partner"}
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
                  No collaboration partners yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start building your professional collaboration network
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsCollaborationDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Partner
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
                      {partner.role} at {partner.organization}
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
                        {partner.collaborationType.replace("-", " ")}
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
                          {partner.status.toUpperCase()}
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

        <TabsContent value="speakers" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Guest Speakers
            </h2>
            <Dialog
              open={isSpeakerDialogOpen}
              onOpenChange={setIsSpeakerDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetSpeakerForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Speaker
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingSpeaker
                      ? "Edit Guest Speaker"
                      : "Add New Guest Speaker"}
                  </DialogTitle>
                  <DialogDescription>
                    Manage your guest speaker contacts and information
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSpeakerSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="speakerName">Name *</Label>
                        <Input
                          id="speakerName"
                          value={speakerFormData.name}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          placeholder="Dr. John Doe"
                        />
                      </div>
                      <div>
                        <Label htmlFor="speakerTitle">Title *</Label>
                        <Input
                          id="speakerTitle"
                          value={speakerFormData.title}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              title: e.target.value,
                            })
                          }
                          required
                          placeholder="Chief Scientist"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="speakerOrganization">
                        Organization *
                      </Label>
                      <Input
                        id="speakerOrganization"
                        value={speakerFormData.organization}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            organization: e.target.value,
                          })
                        }
                        required
                        placeholder="NASA"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="speakerEmail">Email *</Label>
                        <Input
                          id="speakerEmail"
                          type="email"
                          value={speakerFormData.email}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              email: e.target.value,
                            })
                          }
                          required
                          placeholder="john.doe@nasa.gov"
                        />
                      </div>
                      <div>
                        <Label htmlFor="speakerPhone">Phone</Label>
                        <Input
                          id="speakerPhone"
                          value={speakerFormData.phone}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              phone: e.target.value,
                            })
                          }
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="speakerWebsite">Website</Label>
                      <Input
                        id="speakerWebsite"
                        type="url"
                        value={speakerFormData.website}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            website: e.target.value,
                          })
                        }
                        placeholder="https://johndoe.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="speakerExpertise">
                        Expertise (comma-separated) *
                      </Label>
                      <Input
                        id="speakerExpertise"
                        value={speakerFormData.expertise}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            expertise: e.target.value,
                          })
                        }
                        required
                        placeholder="Space Science, Physics, Engineering"
                      />
                    </div>
                    <div>
                      <Label htmlFor="speakerTopics">
                        Speaking Topics (comma-separated) *
                      </Label>
                      <Input
                        id="speakerTopics"
                        value={speakerFormData.topics}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            topics: e.target.value,
                          })
                        }
                        required
                        placeholder="Mars Exploration, STEM Careers, Space Technology"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="speakerAvailability">
                          Availability *
                        </Label>
                        <Input
                          id="speakerAvailability"
                          value={speakerFormData.availability}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              availability: e.target.value,
                            })
                          }
                          required
                          placeholder="Weekdays, 2-week notice required"
                        />
                      </div>
                      <div>
                        <Label htmlFor="speakerFee">Fee</Label>
                        <Input
                          id="speakerFee"
                          value={speakerFormData.fee}
                          onChange={(e) =>
                            setSpeakerFormData({
                              ...speakerFormData,
                              fee: e.target.value,
                            })
                          }
                          placeholder="$500 + travel expenses"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="speakerRating">Rating (1-5) *</Label>
                      <Select
                        value={speakerFormData.rating.toString()}
                        onValueChange={(value) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            rating: parseInt(value),
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">⭐ (1)</SelectItem>
                          <SelectItem value="2">⭐⭐ (2)</SelectItem>
                          <SelectItem value="3">⭐⭐⭐ (3)</SelectItem>
                          <SelectItem value="4">⭐⭐⭐⭐ (4)</SelectItem>
                          <SelectItem value="5">⭐⭐⭐⭐⭐ (5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="speakerPastEvents">Past Events</Label>
                      <Textarea
                        id="speakerPastEvents"
                        value={speakerFormData.pastEvents}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            pastEvents: e.target.value,
                          })
                        }
                        placeholder="Previous speaking engagements and feedback..."
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="speakerNotes">Notes</Label>
                      <Textarea
                        id="speakerNotes"
                        value={speakerFormData.notes}
                        onChange={(e) =>
                          setSpeakerFormData({
                            ...speakerFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Additional notes about this speaker..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsSpeakerDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingSpeaker ? "Update Speaker" : "Add Speaker"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {guestSpeakers.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Mic className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No guest speakers yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Build your guest speaker database for engaging classroom
                  experiences
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsSpeakerDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Speaker
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {guestSpeakers.map((speaker) => (
                <Card
                  key={speaker.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Mic className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {speaker.name}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditSpeaker(speaker)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteSpeaker(speaker.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {speaker.title} at {speaker.organization}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-gray-400" />
                        <span>{speaker.email}</span>
                      </div>
                      {speaker.phone && (
                        <div className="flex items-center">
                          <Phone className="mr-2 h-4 w-4 text-gray-400" />
                          <span>{speaker.phone}</span>
                        </div>
                      )}
                      {speaker.website && (
                        <div className="flex items-center">
                          <Globe className="mr-2 h-4 w-4 text-gray-400" />
                          <a
                            href={speaker.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Website <ExternalLink className="inline h-3 w-3" />
                          </a>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Expertise:</span>{" "}
                        {speaker.expertise.join(", ")}
                      </div>
                      <div>
                        <span className="font-medium">Topics:</span>{" "}
                        {speaker.topics.join(", ")}
                      </div>
                      <div>
                        <span className="font-medium">Availability:</span>{" "}
                        {speaker.availability}
                      </div>
                      {speaker.fee && (
                        <div>
                          <span className="font-medium">Fee:</span>{" "}
                          {speaker.fee}
                        </div>
                      )}
                      <div className="flex items-center">
                        <Star className="mr-1 h-4 w-4 text-yellow-500" />
                        <span>
                          {"⭐".repeat(speaker.rating)} ({speaker.rating}/5)
                        </span>
                      </div>
                      {speaker.notes && (
                        <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                          {speaker.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="network" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Professional Network
            </h2>
            <Dialog
              open={isNetworkDialogOpen}
              onOpenChange={setIsNetworkDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetNetworkForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Contact
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingNetwork
                      ? "Edit Network Contact"
                      : "Add New Network Contact"}
                  </DialogTitle>
                  <DialogDescription>
                    Manage your professional network and relationships
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleNetworkSubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="networkName">Name *</Label>
                        <Input
                          id="networkName"
                          value={networkFormData.name}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          placeholder="Sarah Johnson"
                        />
                      </div>
                      <div>
                        <Label htmlFor="networkTitle">Title *</Label>
                        <Input
                          id="networkTitle"
                          value={networkFormData.title}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              title: e.target.value,
                            })
                          }
                          required
                          placeholder="Principal"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="networkOrganization">
                        Organization *
                      </Label>
                      <Input
                        id="networkOrganization"
                        value={networkFormData.organization}
                        onChange={(e) =>
                          setNetworkFormData({
                            ...networkFormData,
                            organization: e.target.value,
                          })
                        }
                        required
                        placeholder="Lincoln Elementary School"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="networkEmail">Email *</Label>
                        <Input
                          id="networkEmail"
                          type="email"
                          value={networkFormData.email}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              email: e.target.value,
                            })
                          }
                          required
                          placeholder="sarah.johnson@school.edu"
                        />
                      </div>
                      <div>
                        <Label htmlFor="networkPhone">Phone</Label>
                        <Input
                          id="networkPhone"
                          value={networkFormData.phone}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              phone: e.target.value,
                            })
                          }
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="networkLinkedin">LinkedIn</Label>
                        <Input
                          id="networkLinkedin"
                          value={networkFormData.linkedin}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              linkedin: e.target.value,
                            })
                          }
                          placeholder="linkedin.com/in/sarahjohnson"
                        />
                      </div>
                      <div>
                        <Label htmlFor="networkLocation">Location *</Label>
                        <Input
                          id="networkLocation"
                          value={networkFormData.location}
                          onChange={(e) =>
                            setNetworkFormData({
                              ...networkFormData,
                              location: e.target.value,
                            })
                          }
                          required
                          placeholder="New York, NY"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="networkRelationship">
                        Relationship *
                      </Label>
                      <Select
                        value={networkFormData.relationship}
                        onValueChange={(value: any) =>
                          setNetworkFormData({
                            ...networkFormData,
                            relationship: value,
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="colleague">Colleague</SelectItem>
                          <SelectItem value="mentor">Mentor</SelectItem>
                          <SelectItem value="mentee">Mentee</SelectItem>
                          <SelectItem value="peer">Peer</SelectItem>
                          <SelectItem value="supervisor">Supervisor</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="networkMeetingContext">
                        How We Met *
                      </Label>
                      <Input
                        id="networkMeetingContext"
                        value={networkFormData.meetingContext}
                        onChange={(e) =>
                          setNetworkFormData({
                            ...networkFormData,
                            meetingContext: e.target.value,
                          })
                        }
                        required
                        placeholder="Education conference 2023"
                      />
                    </div>
                    <div>
                      <Label htmlFor="networkLastContact">Last Contact</Label>
                      <Input
                        id="networkLastContact"
                        type="date"
                        value={networkFormData.lastContact}
                        onChange={(e) =>
                          setNetworkFormData({
                            ...networkFormData,
                            lastContact: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="networkNotes">Notes</Label>
                      <Textarea
                        id="networkNotes"
                        value={networkFormData.notes}
                        onChange={(e) =>
                          setNetworkFormData({
                            ...networkFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Additional notes about this contact..."
                        rows={3}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsNetworkDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingNetwork ? "Update Contact" : "Add Contact"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {networkContacts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Network className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No network contacts yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Start building your professional network
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsNetworkDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Contact
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {networkContacts.map((contact) => (
                <Card
                  key={contact.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Network className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {contact.name}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditNetwork(contact)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteNetwork(contact.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {contact.title} at {contact.organization}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-gray-400" />
                        <span>{contact.email}</span>
                      </div>
                      {contact.phone && (
                        <div className="flex items-center">
                          <Phone className="mr-2 h-4 w-4 text-gray-400" />
                          <span>{contact.phone}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4 text-gray-400" />
                        <span>{contact.location}</span>
                      </div>
                      {contact.linkedin && (
                        <div className="flex items-center">
                          <Network className="mr-2 h-4 w-4 text-gray-400" />
                          <a
                            href={`https://${contact.linkedin}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            LinkedIn <ExternalLink className="inline h-3 w-3" />
                          </a>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Relationship:</span>{" "}
                        {contact.relationship}
                      </div>
                      <div>
                        <span className="font-medium">Met:</span>{" "}
                        {contact.meetingContext}
                      </div>
                      {contact.lastContact && (
                        <div className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4 text-gray-400" />
                          <span>
                            Last contact:{" "}
                            {new Date(contact.lastContact).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {contact.notes && (
                        <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                          {contact.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="technology" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              Technology Resources
            </h2>
            <Dialog
              open={isTechnologyDialogOpen}
              onOpenChange={setIsTechnologyDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetTechnologyForm()}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingTechnology
                      ? "Edit Technology Resource"
                      : "Add New Technology Resource"}
                  </DialogTitle>
                  <DialogDescription>
                    Manage your educational technology tools and resources
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleTechnologySubmit}>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="technologyName">Name *</Label>
                        <Input
                          id="technologyName"
                          value={technologyFormData.name}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              name: e.target.value,
                            })
                          }
                          required
                          placeholder="Kahoot!"
                        />
                      </div>
                      <div>
                        <Label htmlFor="technologyCategory">Category *</Label>
                        <Select
                          value={technologyFormData.category}
                          onValueChange={(value: any) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              category: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="software">Software</SelectItem>
                            <SelectItem value="hardware">Hardware</SelectItem>
                            <SelectItem value="platform">Platform</SelectItem>
                            <SelectItem value="tool">Tool</SelectItem>
                            <SelectItem value="app">App</SelectItem>
                            <SelectItem value="website">Website</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="technologyDescription">
                        Description *
                      </Label>
                      <Textarea
                        id="technologyDescription"
                        value={technologyFormData.description}
                        onChange={(e) =>
                          setTechnologyFormData({
                            ...technologyFormData,
                            description: e.target.value,
                          })
                        }
                        required
                        placeholder="Interactive quiz platform for student engagement..."
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="technologyUrl">URL</Label>
                        <Input
                          id="technologyUrl"
                          type="url"
                          value={technologyFormData.url}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              url: e.target.value,
                            })
                          }
                          placeholder="https://kahoot.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="technologyCost">Cost Model *</Label>
                        <Select
                          value={technologyFormData.cost}
                          onValueChange={(value: any) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              cost: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="free">Free</SelectItem>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="freemium">Freemium</SelectItem>
                            <SelectItem value="subscription">
                              Subscription
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="technologySubjects">
                          Subjects (comma-separated) *
                        </Label>
                        <Input
                          id="technologySubjects"
                          value={technologyFormData.subjects}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              subjects: e.target.value,
                            })
                          }
                          required
                          placeholder="Math, Science, History"
                        />
                      </div>
                      <div>
                        <Label htmlFor="technologyGradeLevel">
                          Grade Level *
                        </Label>
                        <Input
                          id="technologyGradeLevel"
                          value={technologyFormData.gradeLevel}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              gradeLevel: e.target.value,
                            })
                          }
                          required
                          placeholder="K-12, Elementary, High School"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="technologyRating">Rating (1-5) *</Label>
                      <Select
                        value={technologyFormData.rating.toString()}
                        onValueChange={(value) =>
                          setTechnologyFormData({
                            ...technologyFormData,
                            rating: parseInt(value),
                          })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">⭐ (1)</SelectItem>
                          <SelectItem value="2">⭐⭐ (2)</SelectItem>
                          <SelectItem value="3">⭐⭐⭐ (3)</SelectItem>
                          <SelectItem value="4">⭐⭐⭐⭐ (4)</SelectItem>
                          <SelectItem value="5">⭐⭐⭐⭐⭐ (5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="technologyFeatures">
                        Key Features (comma-separated) *
                      </Label>
                      <Input
                        id="technologyFeatures"
                        value={technologyFormData.features}
                        onChange={(e) =>
                          setTechnologyFormData({
                            ...technologyFormData,
                            features: e.target.value,
                          })
                        }
                        required
                        placeholder="Real-time feedback, Gamification, Analytics"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="technologyPros">Pros</Label>
                        <Textarea
                          id="technologyPros"
                          value={technologyFormData.pros}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              pros: e.target.value,
                            })
                          }
                          placeholder="What works well with this tool..."
                          rows={2}
                        />
                      </div>
                      <div>
                        <Label htmlFor="technologyCons">Cons</Label>
                        <Textarea
                          id="technologyCons"
                          value={technologyFormData.cons}
                          onChange={(e) =>
                            setTechnologyFormData({
                              ...technologyFormData,
                              cons: e.target.value,
                            })
                          }
                          placeholder="Limitations or issues..."
                          rows={2}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="technologyNotes">Notes</Label>
                      <Textarea
                        id="technologyNotes"
                        value={technologyFormData.notes}
                        onChange={(e) =>
                          setTechnologyFormData({
                            ...technologyFormData,
                            notes: e.target.value,
                          })
                        }
                        placeholder="Additional notes about this resource..."
                        rows={2}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsTechnologyDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingTechnology ? "Update Resource" : "Add Resource"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {technologyResources.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Monitor className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No technology resources yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Build your educational technology toolkit
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsTechnologyDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Resource
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {technologyResources.map((resource) => (
                <Card
                  key={resource.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Monitor className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {resource.name}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditTechnology(resource)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteTechnology(resource.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription>
                      {resource.category.toUpperCase()} •{" "}
                      {resource.cost.toUpperCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-600">{resource.description}</p>
                      {resource.url && (
                        <div className="flex items-center">
                          <Globe className="mr-2 h-4 w-4 text-gray-400" />
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            Visit Website{" "}
                            <ExternalLink className="inline h-3 w-3" />
                          </a>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Subjects:</span>{" "}
                        {resource.subjects.join(", ")}
                      </div>
                      <div>
                        <span className="font-medium">Grade Level:</span>{" "}
                        {resource.gradeLevel}
                      </div>
                      <div>
                        <span className="font-medium">Features:</span>{" "}
                        {resource.features.join(", ")}
                      </div>
                      <div className="flex items-center">
                        <Star className="mr-1 h-4 w-4 text-yellow-500" />
                        <span>
                          {"⭐".repeat(resource.rating)} ({resource.rating}/5)
                        </span>
                      </div>
                      {resource.pros && (
                        <div className="mt-2">
                          <span className="font-medium text-green-600">
                            Pros:
                          </span>
                          <p className="text-xs text-gray-600 mt-1">
                            {resource.pros}
                          </p>
                        </div>
                      )}
                      {resource.cons && (
                        <div className="mt-2">
                          <span className="font-medium text-red-600">
                            Cons:
                          </span>
                          <p className="text-xs text-gray-600 mt-1">
                            {resource.cons}
                          </p>
                        </div>
                      )}
                      {resource.notes && (
                        <div className="mt-3 p-2 bg-gray-50 rounded text-xs">
                          {resource.notes}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="forms" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">
              School Forms
            </h2>
            <Dialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => resetFormForm()}
                  disabled={schools.length === 0}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Form
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingForm ? "Edit Form" : "Add New Form"}
                  </DialogTitle>
                  <DialogDescription>
                    {editingForm
                      ? "Update form information"
                      : "Enter the details for the new form"}
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleFormSubmit}>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="schoolId">School *</Label>
                      <select
                        id="schoolId"
                        name="schoolId"
                        value={formFormData.schoolId}
                        onChange={(e) =>
                          setFormFormData({
                            ...formFormData,
                            schoolId: e.target.value,
                          })
                        }
                        required
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="">Select a school</option>
                        {schools.map((school: School) => (
                          <option key={school.id} value={school.id}>
                            {school.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="title">Form Title *</Label>
                      <Input
                        id="title"
                        name="title"
                        value={formFormData.title}
                        onChange={handleFormInputChange}
                        required
                        placeholder="Student Registration Form"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Form Description *</Label>
                      <Textarea
                        id="description"
                        name="description"
                        value={formFormData.description}
                        onChange={handleFormInputChange}
                        required
                        placeholder="Description of what this form is for..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="link">Form Link *</Label>
                      <Input
                        id="link"
                        name="link"
                        type="url"
                        value={formFormData.link}
                        onChange={handleFormInputChange}
                        required
                        placeholder="https://forms.google.com/..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Form Location *</Label>
                      <Input
                        id="location"
                        name="location"
                        value={formFormData.location}
                        onChange={handleFormInputChange}
                        required
                        placeholder="Main Office, Online, Classroom 101, etc."
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsFormDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                    >
                      {editingForm ? "Update Form" : "Add Form"}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {schools.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <SchoolIcon className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No schools available
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  You need to add at least one school before adding forms
                </p>
              </CardContent>
            </Card>
          ) : forms.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No forms yet
                </h3>
                <p className="text-gray-500 text-center mb-4">
                  Get started by adding your first form
                </p>
                <Button
                  className="bg-[#42B72A] hover:bg-[#36A420] text-white"
                  onClick={() => setIsFormDialogOpen(true)}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Your First Form
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {forms.map((form: Form) => (
                <Card
                  key={form.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <FileText className="mr-2 h-5 w-5 text-[#1877F2]" />
                        {form.title}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditForm(form)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteForm(form.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardTitle>
                    <CardDescription className="flex items-center">
                      <SchoolIcon className="mr-1 h-4 w-4" />
                      {form.schoolName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-600">{form.description}</p>
                      <div className="flex items-center">
                        <Link className="mr-2 h-4 w-4 text-gray-500" />
                        <a
                          href={form.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline truncate"
                        >
                          Open Form
                        </a>
                      </div>
                      <div className="flex items-start">
                        <MapPin className="mr-2 h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{form.location}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="text-xs text-gray-500">
                    Created: {new Date(form.createdAt).toLocaleDateString()}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeacherResources;
