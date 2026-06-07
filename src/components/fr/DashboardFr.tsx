import React, { useMemo } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  School,
  BookOpen,
  Users,
  FileText,
  Activity,
} from "lucide-react";
import { useInRouterContext, useNavigate } from "react-router-dom";
import { useSchools, useCourses } from "@/hooks/useLocalStorage";

interface DashboardProps {
  schoolCount?: number;
  courseCount?: number;
  lessonCount?: number;
  recentActivities?: Array<{
    id: string;
    type: string;
    name: string;
    timestamp: string;
  }>;
}

const DashboardFrContent = ({
  schoolCount = 0,
  courseCount = 0,
  lessonCount = 0,
  recentActivities = [],
  navigate,
}: DashboardProps & { navigate: (to: string) => void }) => {
  // Pull real data from local storage hooks
  const [schools] = useSchools();
  const [courses] = useCourses();

  const computedSchoolCount = Array.isArray(schools) ? schools.length : schoolCount;
  const computedCourseCount = Array.isArray(courses) ? courses.length : courseCount;

  const formatRelativeTime = (iso?: string) => {
    if (!iso) return "";
    const d = new Date(iso);
    const diffMs = Date.now() - d.getTime();
    const mins = Math.floor(diffMs / 60000);
    if (mins < 60) return `Il y a ${mins} minute${mins > 1 ? "s" : ""}`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `Il y a ${hrs} heure${hrs > 1 ? "s" : ""}`;
    const days = Math.floor(hrs / 24);
    return `Il y a ${days} jour${days > 1 ? "s" : ""}`;
  };

  const computedActivities = useMemo(() => {
    const acts: { id: string; type: string; name: string; timestamp: string; at: number }[] = [];
    (schools || []).forEach((s: any) => {
      const when = s?.updatedAt || s?.createdAt;
      acts.push({
        id: `school-${s?.id}`,
        type: "school",
        name: s?.name || "École",
        timestamp: formatRelativeTime(when),
        at: when ? new Date(when).getTime() : 0,
      });
    });
    (courses || []).forEach((c: any) => {
      const when = c?.updatedAt || c?.createdAt;
      acts.push({
        id: `course-${c?.id}`,
        type: "course",
        name: c?.title || c?.name || "Cours",
        timestamp: formatRelativeTime(when),
        at: when ? new Date(when).getTime() : 0,
      });
    });
    return acts.sort((a, b) => b.at - a.at).slice(0, 10).map(({ at, ...rest }) => rest);
  }, [schools, courses]);

  const activitiesToShow = computedActivities.length > 0 ? computedActivities : recentActivities;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Aperçu du Tableau de Bord
        </h2>
        <p className="text-gray-600">
          Bienvenue sur votre tableau de bord d'enseignement. Voici un résumé de vos données.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <School className="mr-2 h-5 w-5 text-blue-600" />
              Écoles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{computedSchoolCount}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/fr/schools')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Ajouter une École
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <BookOpen className="mr-2 h-5 w-5 text-blue-600" />
              Cours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{computedCourseCount}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/fr/courses')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Ajouter un Cours
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <FileText className="mr-2 h-5 w-5 text-blue-600" />
              Plans de Leçon
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{lessonCount}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/fr/lesson-planning')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Créer une Leçon
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Actions Rapides
        </h3>
        <div className="flex flex-wrap gap-3">
          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/fr/schools')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Nouvelle École
          </Button>
          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/fr/courses')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Nouveau Cours
          </Button>
          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/fr/lesson-planning')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Nouveau Plan de Leçon
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Activité Récente
        </h3>
        <Card>
          <CardContent className="p-0">
            <ul className="divide-y divide-gray-200">
              {activitiesToShow.map((activity) => (
                <li key={activity.id} className="p-4 flex items-center">
                  <div className="mr-4">
                    {activity.type === "school" && (
                      <School className="h-6 w-6 text-blue-600" />
                    )}
                    {activity.type === "course" && (
                      <BookOpen className="h-6 w-6 text-blue-600" />
                    )}
                    {activity.type === "lesson" && (
                      <FileText className="h-6 w-6 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.name}</p>
                    <p className="text-sm text-gray-500">
                      {activity.timestamp}
                    </p>
                  </div>
                  <Activity className="h-4 w-4 text-gray-400" />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-4 mt-8">
        <p className="text-sm">
          Fait avec amour à Montague IPÉ par{" "}
          <a
            href="https://nejostudios.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-300"
          >
            Nejo studios
          </a>
        </p>
      </footer>
    </div>
  );
};

const DashboardFrWithRouter = (props: DashboardProps) => {
  const navigate = useNavigate();
  return <DashboardFrContent {...props} navigate={(to: string) => navigate(to)} />;
};

const DashboardFrNoRouter = (props: DashboardProps) => {
  const navigate = (to: string) => {
    window.location.href = to;
  };
  return <DashboardFrContent {...props} navigate={navigate} />;
};

const DashboardFr = (props: DashboardProps) => {
  const inRouter = useInRouterContext();
  return inRouter ? (
    <DashboardFrWithRouter {...props} />
  ) : (
    <DashboardFrNoRouter {...props} />
  );
};

export default DashboardFr;