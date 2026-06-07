import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocalStorage, useUserSettings } from "@/hooks/useLocalStorage";
import { Event } from "@/types";
import { Plus, Trash2, Edit2, Save, X, Calendar as CalendarIcon, Settings } from "lucide-react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getTodayInTimezone, formatDateInTimezone, getTimezones } from "@/lib/dateUtils";

const EventsFr = () => {
  const [events, setEvents] = useLocalStorage<Event[]>("events", []);
  const [userSettings, setUserSettings] = useUserSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    date: getTodayInTimezone(userSettings.timezone),
    type: "other" as Event["type"],
    description: "",
    location: "",
    startTime: "",
    endTime: "",
  });

  const eventTypes = [
    { value: "school-fair", label: "Foire Scolaire" },
    { value: "pd-day", label: "Journée Pédagogique" },
    { value: "holiday", label: "Congé" },
    { value: "meeting", label: "Réunion" },
    { value: "deadline", label: "Date Limite" },
    { value: "other", label: "Autre" },
  ];

  const getEventTypeColor = (type: Event["type"]) => {
    const colors = {
      "school-fair": "bg-purple-100 text-purple-800",
      "pd-day": "bg-blue-100 text-blue-800",
      "holiday": "bg-red-100 text-red-800",
      "meeting": "bg-yellow-100 text-yellow-800",
      "deadline": "bg-orange-100 text-orange-800",
      "other": "bg-gray-100 text-gray-800",
    };
    return colors[type];
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId) {
      setEvents(
        events.map((event) =>
          event.id === editingId
            ? {
                ...event,
                ...formData,
                updatedAt: new Date().toISOString(),
              }
            : event
        )
      );
      setEditingId(null);
    } else {
      const newEvent: Event = {
        id: crypto.randomUUID(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setEvents([newEvent, ...events]);
    }

    setFormData({
      title: "",
      date: getTodayInTimezone(userSettings.timezone),
      type: "other",
      description: "",
      location: "",
      startTime: "",
      endTime: "",
    });
    setIsAdding(false);
  };

  const handleEdit = (event: Event) => {
    setFormData({
      title: event.title,
      date: event.date,
      type: event.type,
      description: event.description || "",
      location: event.location || "",
      startTime: event.startTime || "",
      endTime: event.endTime || "",
    });
    setEditingId(event.id);
    setIsAdding(true);
  };

  const handleDelete = (id: string) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      title: "",
      date: getTodayInTimezone(userSettings.timezone),
      type: "other",
      description: "",
      location: "",
      startTime: "",
      endTime: "",
    });
  };

  // Sort events by date
  const sortedEvents = [...events].sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-[#1877f2] mb-2">Événements</h1>
          <p className="text-gray-600">
            Gérez les événements scolaires, journées pédagogiques, congés et dates importantes
          </p>
        </div>
        <Dialog open={showSettings} onOpenChange={setShowSettings}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Paramètres de Fuseau Horaire
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Paramètres de Fuseau Horaire</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="timezone">Sélectionnez Votre Fuseau Horaire</Label>
                <Select
                  value={userSettings.timezone}
                  onValueChange={(value) =>
                    setUserSettings({ ...userSettings, timezone: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {getTimezones().map((tz) => (
                      <SelectItem key={tz.value} value={tz.value}>
                        {tz.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500 mt-2">
                  Fuseau horaire actuel: {userSettings.timezone}
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="mb-6 bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un Nouvel Événement
        </Button>
      )}

      {isAdding && (
        <Card className="mb-6 border-[#1877f2]">
          <CardHeader>
            <CardTitle className="text-[#1877f2]">
              {editingId ? "Modifier l'Événement" : "Nouvel Événement"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">Titre de l'Événement *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="ex: Foire Scolaire de Printemps"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="type">Type d'Événement *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) =>
                      setFormData({ ...formData, type: value as Event["type"] })
                    }
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner le type d'événement" />
                    </SelectTrigger>
                    <SelectContent>
                      {eventTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="date">Date *</Label>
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
                  <Label htmlFor="startTime">Heure de Début</Label>
                  <input
                    id="startTime"
                    type="time"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="endTime">Heure de Fin</Label>
                  <input
                    id="endTime"
                    type="time"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({ ...formData, endTime: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="location">Lieu</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="ex: Gymnase de l'École"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Détails supplémentaires sur l'événement..."
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="bg-[#90EE90] hover:bg-[#7FDD7F] text-black"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? "Mettre à Jour" : "Enregistrer"} l'Événement
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                >
                  <X className="w-4 h-4 mr-2" />
                  Annuler
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {sortedEvents.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              Aucun événement pour le moment. Commencez par ajouter votre premier événement!
            </CardContent>
          </Card>
        ) : (
          sortedEvents.map((event) => (
            <Card key={event.id} className="border-l-4 border-l-[#1877f2]">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CardTitle className="text-xl text-[#1877f2]">
                        {event.title}
                      </CardTitle>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${getEventTypeColor(event.type)}`}
                      >
                        {eventTypes.find((t) => t.value === event.type)?.label}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 gap-4">
                      <div className="flex items-center gap-1">
                        <CalendarIcon className="w-4 h-4" />
                        {formatDateInTimezone(event.date, userSettings.timezone)}
                      </div>
                      {event.startTime && (
                        <div>
                          {event.startTime}
                          {event.endTime && ` - ${event.endTime}`}
                        </div>
                      )}
                    </div>
                    {event.location && (
                      <p className="text-sm text-gray-600 mt-1">
                        📍 {event.location}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(event)}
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
                          <AlertDialogTitle>Supprimer l'Événement</AlertDialogTitle>
                          <AlertDialogDescription>
                            Êtes-vous sûr de vouloir supprimer cet événement? Cette action ne peut pas être annulée.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(event.id)}
                            className="bg-red-500 hover:bg-red-600"
                          >
                            Supprimer
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </CardHeader>
              {event.description && (
                <CardContent>
                  <p className="text-gray-700 whitespace-pre-wrap">
                    {event.description}
                  </p>
                </CardContent>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default EventsFr;