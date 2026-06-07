import React, { useState } from "react";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocalStorage, useUserSettings } from "@/hooks/useLocalStorage";
import { Event } from "@/types";
import { dateToStringInTimezone, formatDateInTimezone } from "@/lib/dateUtils";

const CalendarFr = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [events] = useLocalStorage<Event[]>("events", []);
  const [userSettings] = useUserSettings();

  const monthNames = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];

  const navigateMonth = (direction: "prev" | "next") => {
    const newMonth = new Date(currentMonth);
    if (direction === "prev") {
      newMonth.setMonth(currentMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(currentMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    setSelectedDate(today);
  };

  const formatSelectedDate = (date: Date | undefined) => {
    if (!date) return "Aucune date sélectionnée";
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: userSettings.timezone,
    });
  };

  // Get events for selected date
  const getEventsForDate = (date: Date | undefined) => {
    if (!date) return [];
    const dateStr = dateToStringInTimezone(date, userSettings.timezone);
    return events.filter((event) => event.date === dateStr);
  };

  // Get upcoming events (next 7 days)
  const getUpcomingEvents = () => {
    const today = new Date();
    const todayStr = dateToStringInTimezone(today, userSettings.timezone);
    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);
    const nextWeekStr = dateToStringInTimezone(nextWeek, userSettings.timezone);
    
    return events
      .filter((event) => {
        return event.date >= todayStr && event.date <= nextWeekStr;
      })
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);
  };

  // Check if a date has events
  const hasEvents = (date: Date) => {
    const dateStr = dateToStringInTimezone(date, userSettings.timezone);
    return events.some((event) => event.date === dateStr);
  };

  // Check if a date is today
  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  // Check if today has events
  const todayHasEvents = () => {
    const today = new Date();
    return hasEvents(today);
  };

  const selectedDateEvents = getEventsForDate(selectedDate);
  const upcomingEvents = getUpcomingEvents();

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

  const eventTypeLabels = {
    "school-fair": "Foire Scolaire",
    "pd-day": "Journée Pédagogique",
    "holiday": "Congé",
    "meeting": "Réunion",
    "deadline": "Date Limite",
    "other": "Autre",
  };

  return (
    <div className="max-w-6xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1877F2]">Calendrier</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fuseau horaire: {userSettings.timezone}
          </p>
        </div>
        <Button
          onClick={goToToday}
          className="bg-[#42B72A] hover:bg-[#36A420] text-white"
        >
          Aujourd'hui
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Main Calendar */}
        <div className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl text-[#1877F2]">
                  {monthNames[currentMonth.getMonth()]}{" "}
                  {currentMonth.getFullYear()}
                </CardTitle>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth("prev")}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateMonth("next")}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex justify-center">
                <CalendarComponent
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  month={currentMonth}
                  onMonthChange={setCurrentMonth}
                  className="rounded-md border-0 w-full"
                  modifiers={{
                    hasEvent: (date) => hasEvents(date),
                    todayWithEvent: (date) => isToday(date) && hasEvents(date),
                  }}
                  modifiersClassNames={{
                    hasEvent: "bg-[#1877F2]/20 border-2 border-[#1877F2] font-bold rounded-full",
                    todayWithEvent: "bg-gradient-to-br from-[#42B72A] to-[#1877F2] text-white border-2 border-[#42B72A] font-bold rounded-full shadow-lg",
                  }}
                  classNames={{
                    months:
                      "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 w-full",
                    month: "space-y-4 w-full",
                    caption:
                      "flex justify-center pt-1 relative items-center mb-4",
                    caption_label: "text-lg font-semibold text-[#1877F2]",
                    nav: "space-x-1 flex items-center",
                    nav_button:
                      "h-8 w-8 bg-transparent p-0 opacity-50 hover:opacity-100 border border-gray-300 rounded",
                    nav_button_previous: "absolute left-1",
                    nav_button_next: "absolute right-1",
                    table: "w-full border-collapse space-y-1",
                    head_row: "flex w-full",
                    head_cell:
                      "text-gray-600 rounded-md w-full font-semibold text-sm py-2 text-center",
                    row: "flex w-full mt-2",
                    cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 w-full h-12 flex items-center justify-center",
                    day: "h-10 w-10 p-0 font-normal aria-selected:opacity-100 hover:bg-[#1877F2]/10 rounded-full transition-colors",
                    day_selected:
                      "bg-[#1877F2] text-white hover:bg-[#1877F2] hover:text-white focus:bg-[#1877F2] focus:text-white",
                    day_today: "bg-[#42B72A] text-white font-semibold border-2 border-[#42B72A]",
                    day_outside: "text-gray-400 opacity-50",
                    day_disabled: "text-gray-300 opacity-30",
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Selected Date Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#1877F2]">
                Date Sélectionnée
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-2">
                {formatSelectedDate(selectedDate)}
              </p>
              {selectedDate && (
                <div className="text-xs text-gray-500">
                  <p>
                    Jour de l'année:{" "}
                    {Math.ceil(
                      (selectedDate.getTime() -
                        new Date(selectedDate.getFullYear(), 0, 0).getTime()) /
                        (1000 * 60 * 60 * 24),
                    )}
                  </p>
                  <p>
                    Semaine:{" "}
                    {Math.ceil(
                      Math.ceil(
                        (selectedDate.getTime() -
                          new Date(
                            selectedDate.getFullYear(),
                            0,
                            0,
                          ).getTime()) /
                          (1000 * 60 * 60 * 24),
                      ) / 7,
                    )}
                  </p>
                </div>
              )}
              
              {/* Events for selected date */}
              {selectedDateEvents.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    Événements ce jour:
                  </p>
                  <div className="space-y-2">
                    {selectedDateEvents.map((event) => (
                      <div key={event.id} className="text-sm">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${getEventTypeColor(event.type)}`}
                          >
                            {eventTypeLabels[event.type]}
                          </span>
                        </div>
                        <p className="font-medium text-gray-800 mt-1">
                          {event.title}
                        </p>
                        {event.startTime && (
                          <p className="text-xs text-gray-600">
                            {event.startTime}
                            {event.endTime && ` - ${event.endTime}`}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#1877F2]">
                Ce Mois-ci
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Jours d'École:</span>
                  <span className="font-medium">~20</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fins de Semaine:</span>
                  <span className="font-medium">8-10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Aujourd'hui:</span>
                  <span className="font-medium text-[#42B72A]">
                    {new Date().toLocaleDateString("fr-FR", {
                      month: "short",
                      day: "numeric",
                      timeZone: userSettings.timezone,
                    })}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#1877F2]">
                Événements à Venir
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingEvents.length === 0 ? (
                <p className="text-sm text-gray-500 italic">
                  Aucun événement à venir dans les 7 prochains jours.
                </p>
              ) : (
                <div className="space-y-3">
                  {upcomingEvents.map((event) => (
                    <div key={event.id} className="text-sm border-l-2 border-[#1877F2] pl-2">
                      <p className="font-medium text-gray-800">{event.title}</p>
                      <p className="text-xs text-gray-600">
                        {formatDateInTimezone(event.date, userSettings.timezone, {
                          month: "short",
                          day: "numeric",
                        })}
                        {event.startTime && ` à ${event.startTime}`}
                      </p>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${getEventTypeColor(event.type)}`}
                      >
                        {eventTypeLabels[event.type]}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#1877F2]">
                Actions Rapides
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => (window.location.href = "/fr/events")}
              >
                📅 Gérer les Événements
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => (window.location.href = "/fr/lesson-planning")}
              >
                📝 Planifier une Leçon
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => (window.location.href = "/fr/communications")}
              >
                📞 Enregistrer une Communication
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={() => (window.location.href = "/fr/courses")}
              >
                📚 Voir les Cours
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CalendarFr;
