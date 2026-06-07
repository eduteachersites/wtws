import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Calendar, Lightbulb, Heart } from "lucide-react";
import { MotivationalContent } from "@/types";
import { useMotivationalContent } from "@/hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";

const MotivationFr = () => {
  const [motivationalContent] = useMotivationalContent();
  const [defaultQuotes, setDefaultQuotes] = useState<MotivationalContent[]>([]);
  const navigate = useNavigate();

  const today = new Date();
  const dayOfYear = Math.ceil(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  useEffect(() => {
    const loadDefaultQuotes = async () => {
      try {
        const response = await fetch("/motivational-quotes.txt");
        if (response.ok) {
          const text = await response.text();
          const parsedQuotes = parseMotivationalFile(text);
          setDefaultQuotes(parsedQuotes);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des citations:", error);
        setDefaultQuotes(hardcodedDefaultContent);
      }
    };

    loadDefaultQuotes();
  }, []);

  const hardcodedDefaultContent: MotivationalContent[] = [
    {
      day: 1,
      type: "Motivational Quote",
      text: "Un bon enseignant peut inspirer l'espoir, enflammer l'imagination et inculquer l'amour de l'apprentissage.",
      author: "Brad Henry",
    },
    {
      day: 2,
      type: "Pedagogical Insight",
      text: "Soyez attentif aux divers styles d'apprentissage de vos élèves. Qu'ils soient visuels, auditifs ou kinesthésiques, essayez d'incorporer une variété de méthodes d'enseignement pour engager tout le monde.",
    },
    {
      day: 3,
      type: "Child Development Tip",
      text: "Dans la petite enfance (M-2), le cerveau des enfants développe encore des compétences motrices critiques. Offrez beaucoup d'opportunités pour l'activité physique, comme l'écriture, le dessin et les jeux de mouvement.",
    },
    {
      day: 10,
      type: "Motivational Quote",
      text: "Les enseignants affectent l'éternité; personne ne peut dire où s'arrête leur influence.",
      author: "Henry Brooks Adams",
    },
  ];

  const getMotivationalContent = (day: number) => {
    const contentArray =
      motivationalContent.length > 0
        ? motivationalContent
        : defaultQuotes.length > 0
          ? defaultQuotes
          : hardcodedDefaultContent;

    const dayContent = contentArray.find(
      (content: MotivationalContent) => content.day === day,
    );

    if (dayContent) {
      return {
        ...dayContent,
        icon: getIconForType(dayContent.type),
      };
    }

    const cycleIndex = (day - 1) % contentArray.length;
    const fallbackContent = contentArray[cycleIndex];

    return {
      ...fallbackContent,
      icon: getIconForType(fallbackContent.type),
    };
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "Motivational Quote":
        return <Quote className="w-5 h-5" />;
      case "Pedagogical Insight":
        return <Lightbulb className="w-5 h-5" />;
      case "Child Development Tip":
        return <Heart className="w-5 h-5" />;
      default:
        return <Quote className="w-5 h-5" />;
    }
  };

  const parseMotivationalFile = (text: string): MotivationalContent[] => {
    const content: MotivationalContent[] = [];
    const entries = text.split(/_{20,}/).filter((entry) => entry.trim());

    for (const entry of entries) {
      const lines = entry
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line);

      if (lines.length < 3) continue;

      const dateStr = lines[0];
      const day = parseDateToDayOfYear(dateStr);

      if (day === -1) continue;

      const type = lines[1].trim() as
        | "Motivational Quote"
        | "Pedagogical Insight"
        | "Child Development Tip";

      if (
        ![
          "Motivational Quote",
          "Pedagogical Insight",
          "Child Development Tip",
        ].includes(type)
      ) {
        continue;
      }

      const textLine = lines.slice(2).join(" ").trim();
      let text = textLine;
      let author: string | undefined;

      if (textLine.includes('"') && textLine.includes("–")) {
        const quoteMatch = textLine.match(/"([^"]+)"/);
        const authorMatch = textLine.match(/–\s*(.+)$/);

        if (quoteMatch && authorMatch) {
          text = quoteMatch[1];
          author = authorMatch[1].trim();
        }
      }

      content.push({ day, type, text, author });
    }

    return content;
  };

  const parseDateToDayOfYear = (dateStr: string): number => {
    const months = {
      January: 0,
      February: 1,
      March: 2,
      April: 3,
      May: 4,
      June: 5,
      July: 6,
      August: 7,
      September: 8,
      October: 9,
      November: 10,
      December: 11,
    };

    const parts = dateStr.split(" ");
    if (parts.length !== 2) return -1;

    const monthName = parts[0];
    const dayNum = parseInt(parts[1]);

    if (!(monthName in months) || isNaN(dayNum)) return -1;

    const currentYear = new Date().getFullYear();
    const date = new Date(
      currentYear,
      months[monthName as keyof typeof months],
      dayNum,
    );
    const startOfYear = new Date(currentYear, 0, 0);

    return Math.ceil(
      (date.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24),
    );
  };

  const todaysContent = getMotivationalContent(dayOfYear);

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Motivational Quote":
        return "text-[#1877F2]";
      case "Pedagogical Insight":
        return "text-[#42B72A]";
      case "Child Development Tip":
        return "text-purple-600";
      default:
        return "text-[#1877F2]";
    }
  };

  const getTypeBackground = (type: string) => {
    switch (type) {
      case "Motivational Quote":
        return "bg-[#1877F2]/5";
      case "Pedagogical Insight":
        return "bg-[#42B72A]/5";
      case "Child Development Tip":
        return "bg-purple-50";
      default:
        return "bg-[#1877F2]/5";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "Motivational Quote":
        return "Citation Motivante";
      case "Pedagogical Insight":
        return "Conseil Pédagogique";
      case "Child Development Tip":
        return "Conseil sur le Développement de l'Enfant";
      default:
        return type;
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#1877F2]">Motivation Quotidienne</h1>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          {today.toLocaleDateString("fr-FR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      <Card
        className={`mb-8 ${getTypeBackground(todaysContent.type)} border-l-4 border-l-current shadow-lg`}
      >
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-3">
            <span className={getTypeColor(todaysContent.type)}>
              {todaysContent.icon}
            </span>
            <CardTitle
              className={`text-2xl ${getTypeColor(todaysContent.type)}`}
            >
              {getTypeLabel(todaysContent.type)}
            </CardTitle>
            <span className="text-sm text-gray-500 ml-auto">
              Jour {dayOfYear} de {new Date().getFullYear()}
            </span>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <blockquote className="text-2xl leading-relaxed text-gray-800 mb-6 italic font-light text-center">
            &quot;{todaysContent.text}&quot;
          </blockquote>
          {todaysContent.author && (
            <p className="text-center text-gray-600 font-medium text-lg">
              — {todaysContent.author}
            </p>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-[#1877F2]/10 to-[#1877F2]/5">
          <CardHeader>
            <CardTitle className="text-[#1877F2] flex items-center">
              <Heart className="w-5 h-5 mr-2" />
              Bien-être de l'Enseignant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              N'oubliez pas de prendre soin de vous. Un enseignant bien reposé et heureux
              crée un meilleur environnement d'apprentissage.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/fr/teacher-wellness")}
              className="w-full"
            >
              Visiter le Centre de Bien-être
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#42B72A]/10 to-[#42B72A]/5">
          <CardHeader>
            <CardTitle className="text-[#42B72A] flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              Conseil d'Enseignement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Essayez la stratégie &quot;Penser-Partager-Discuter&quot; aujourd'hui. Elle encourage
              la participation des élèves et l'apprentissage par les pairs.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/fr/lesson-planning")}
              className="w-full"
            >
              Planifier une Leçon
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-100 to-purple-50">
          <CardHeader>
            <CardTitle className="text-purple-600 flex items-center">
              <Quote className="w-5 h-5 mr-2" />
              Réflexion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Quelle est une chose qui s'est bien passée dans votre classe cette semaine?
              Célébrez les petites victoires!
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/fr/reflections")}
              className="w-full"
            >
              Notez Vos Pensées
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-[#1877F2]/10 to-[#1877F2]/5 border-l-4 border-l-[#1877F2]">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-[#1877F2] mb-2">Objectif</h3>
            <p className="text-xs text-gray-600">Buts pour l'année scolaire</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#42B72A]/10 to-[#42B72A]/5 border-l-4 border-l-[#42B72A]">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-[#42B72A] mb-2">Personnes</h3>
            <p className="text-xs text-gray-600">
              Qui vous devez être & qualités que vous aimeriez avoir
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-100 to-purple-50 border-l-4 border-l-purple-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-purple-600 mb-2">Pédagogie</h3>
            <p className="text-xs text-gray-600">
              Votre philosophie & approche de votre rôle
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-100 to-orange-50 border-l-4 border-l-orange-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-orange-600 mb-2">Pratique</h3>
            <p className="text-xs text-gray-600">
              Actions quotidiennes auxquelles vous vous engagez même quand vous n'en avez pas envie
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-100 to-teal-50 border-l-4 border-l-teal-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-teal-600 mb-2">Progrès</h3>
            <p className="text-xs text-gray-600">
              Comment vous saurez que vous êtes sur la bonne voie
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="my-10 text-center">
        <div className="text-3xl md:text-5xl font-bold text-[#1877F2]">
          Je suis un bon enseignant.
        </div>
      </div>

      <footer className="bg-black text-white text-center py-4 mt-8">
        <p className="text-sm">Fait avec amour à Montague PE</p>
      </footer>
    </div>
  );
};

export default MotivationFr;