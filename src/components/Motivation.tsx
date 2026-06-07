import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Quote, Calendar, Lightbulb, Heart } from "lucide-react";
import { MotivationalContent } from "@/types";
import { useMotivationalContent } from "@/hooks/useLocalStorage";
import { useNavigate } from "react-router-dom";

const Motivation = () => {
  const [motivationalContent] = useMotivationalContent();
  const [defaultQuotes, setDefaultQuotes] = useState<MotivationalContent[]>([]);
  const navigate = useNavigate();

  const today = new Date();
  const dayOfYear = Math.ceil(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  // Load default quotes from the public file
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
        console.error("Error loading default quotes:", error);
        // Fallback to hardcoded quotes if file fails to load
        setDefaultQuotes(hardcodedDefaultContent);
      }
    };

    loadDefaultQuotes();
  }, []);

  // Hardcoded fallback content (in case file loading fails)
  const hardcodedDefaultContent: MotivationalContent[] = [
    {
      day: 1,
      type: "Motivational Quote",
      text: "A good teacher can inspire hope, ignite the imagination, and instill a love of learning.",
      author: "Brad Henry",
    },
    {
      day: 2,
      type: "Pedagogical Insight",
      text: "Be mindful of your students' diverse learning styles. Whether they're visual, auditory, or kinesthetic learners, try to incorporate a variety of teaching methods to engage everyone.",
    },
    {
      day: 3,
      type: "Child Development Tip",
      text: "In early childhood (K-2), children's brains are still developing critical motor skills. Provide lots of opportunities for physical activity, such as writing, drawing, and movement games, to help them grow.",
    },
    {
      day: 4,
      type: "Motivational Quote",
      text: "Teaching is the one profession that creates all other professions.",
      author: "Unknown",
    },
    {
      day: 5,
      type: "Pedagogical Insight",
      text: "Effective classroom management starts with relationships. Greet your students by name, show genuine interest in their lives, and build trust before expecting compliance or engagement.",
    },
    {
      day: 6,
      type: "Child Development Tip",
      text: "Between ages 6–8 (Grades 1–3), children begin developing stronger logic and number sense. Support this by integrating hands-on math and real-world problem solving into daily lessons.",
    },
    {
      day: 7,
      type: "Motivational Quote",
      text: "They may forget what you said, but they will never forget how you made them feel.",
      author: "Carl W. Buehner",
    },
    {
      day: 8,
      type: "Pedagogical Insight",
      text: "Use formative assessment regularly—not just for grading, but to guide instruction. Quick check-ins like exit tickets, thumbs up/down, or short reflection questions go a long way.",
    },
    {
      day: 9,
      type: "Child Development Tip",
      text: "From ages 9–11 (Grades 4–6), students develop more self-awareness and start comparing themselves to peers. Encourage individual progress and emphasize effort over competition.",
    },
    {
      day: 10,
      type: "Motivational Quote",
      text: "Teachers affect eternity; no one can tell where their influence stops.",
      author: "Henry Brooks Adams",
    },
    {
      day: 11,
      type: "Motivational Quote",
      text: "It is the supreme art of the teacher to awaken joy in creative expression and knowledge.",
      author: "Albert Einstein",
    },
  ];

  // Get motivational content for a specific day
  const getMotivationalContent = (day: number) => {
    // Priority: 1. User uploaded content, 2. Default quotes from file, 3. Hardcoded fallback
    const contentArray =
      motivationalContent.length > 0
        ? motivationalContent
        : defaultQuotes.length > 0
          ? defaultQuotes
          : hardcodedDefaultContent;

    // Find content for the specific day
    const dayContent = contentArray.find(
      (content: MotivationalContent) => content.day === day,
    );

    if (dayContent) {
      return {
        ...dayContent,
        icon: getIconForType(dayContent.type),
      };
    }

    // If no content for this day, cycle through available content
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

  // Parse the uploaded file content
  const parseMotivationalFile = (text: string): MotivationalContent[] => {
    const content: MotivationalContent[] = [];

    // Split by the separator line (underscores)
    const entries = text.split(/_{20,}/).filter((entry) => entry.trim());

    for (const entry of entries) {
      const lines = entry
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line);

      if (lines.length < 3) continue;

      // Parse date (e.g., "January 1")
      const dateStr = lines[0];
      const day = parseDateToDayOfYear(dateStr);

      if (day === -1) continue; // Skip if date parsing failed

      // Parse type
      const type = lines[1].trim() as
        | "Motivational Quote"
        | "Pedagogical Insight"
        | "Child Development Tip";

      // Validate type
      if (
        ![
          "Motivational Quote",
          "Pedagogical Insight",
          "Child Development Tip",
        ].includes(type)
      ) {
        continue;
      }

      // Parse text and author
      const textLine = lines.slice(2).join(" ").trim();
      let text = textLine;
      let author: string | undefined;

      // Check if it's a quote with author (contains quotes and dash)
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

  // Helper function to convert date string to day of year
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

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#1877F2]">Daily Motivation</h1>
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          {today.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>

      {/* Today's Content */}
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
              {todaysContent.type}
            </CardTitle>
            <span className="text-sm text-gray-500 ml-auto">
              Day {dayOfYear} of {new Date().getFullYear()}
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

      {/* Additional Motivation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-[#1877F2]/10 to-[#1877F2]/5">
          <CardHeader>
            <CardTitle className="text-[#1877F2] flex items-center">
              <Heart className="w-5 h-5 mr-2" />
              Teacher Wellness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Remember to take care of yourself. A well-rested and happy teacher
              creates a better learning environment.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/teacher-wellness")}
              className="w-full"
            >
              Visit Wellness Hub
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#42B72A]/10 to-[#42B72A]/5">
          <CardHeader>
            <CardTitle className="text-[#42B72A] flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              Teaching Tip
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              Try the &quot;Think-Pair-Share&quot; strategy today. It encourages
              student participation and peer learning.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/lesson-planning")}
              className="w-full"
            >
              Plan a Lesson
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-100 to-purple-50">
          <CardHeader>
            <CardTitle className="text-purple-600 flex items-center">
              <Quote className="w-5 h-5 mr-2" />
              Reflection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              What's one thing that went well in your classroom this week?
              Celebrate the small victories!
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/reflections")}
              className="w-full"
            >
              Journal Your Thoughts
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Teaching Reminders */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <Card className="bg-gradient-to-br from-[#1877F2]/10 to-[#1877F2]/5 border-l-4 border-l-[#1877F2]">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-[#1877F2] mb-2">Purpose</h3>
            <p className="text-xs text-gray-600">Goals for the school year</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#42B72A]/10 to-[#42B72A]/5 border-l-4 border-l-[#42B72A]">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-[#42B72A] mb-2">People</h3>
            <p className="text-xs text-gray-600">
              Who you need to be & qualities you'd like to have
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-100 to-purple-50 border-l-4 border-l-purple-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-purple-600 mb-2">Pedagogy</h3>
            <p className="text-xs text-gray-600">
              Your philosophy & approach to your role
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-100 to-orange-50 border-l-4 border-l-orange-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-orange-600 mb-2">Practice</h3>
            <p className="text-xs text-gray-600">
              Daily actions you commit to even when you don't feel like it
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-100 to-teal-50 border-l-4 border-l-teal-600">
          <CardContent className="p-4 text-center">
            <h3 className="font-bold text-teal-600 mb-2">Progress</h3>
            <p className="text-xs text-gray-600">
              How you'll know you're on the right track
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="my-10 text-center">
        <div className="text-3xl md:text-5xl font-bold text-[#1877F2]">
          I am a good teacher.
        </div>
      </div>

    </div>
  );
};

export default Motivation;