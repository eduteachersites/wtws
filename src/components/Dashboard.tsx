import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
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
import { useCourses, useLessonPlans, useSchools } from "@/hooks/useLocalStorage";
import { useInRouterContext, useNavigate } from "react-router-dom";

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

// Extracted content component that accepts a navigate function
const DashboardContent = ({
  schoolCount = 0,
  courseCount = 0,
  lessonCount = 0,
  recentActivities = [
    { id: "1", type: "school", name: "Lincoln High School", timestamp: "2 hours ago" },
    { id: "2", type: "course", name: "English Literature 101", timestamp: "1 day ago" },
    { id: "3", type: "lesson", name: "Poetry Analysis", timestamp: "2 days ago" },
  ],
  navigate,
}: DashboardProps & { navigate: (to: string) => void }) => {
  const [schools] = useSchools();
  const [courses] = useCourses();
  const [lessonPlans] = useLessonPlans();

  const formatRelative = (iso?: string) => {
    if (!iso) return "";
    const now = Date.now();
    const t = new Date(iso).getTime();
    const diff = Math.max(0, now - t);
    const m = Math.floor(diff / 60000);
    if (m < 1) return "just now";
    if (m < 60) return `${m} min ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
    const d = Math.floor(h / 24);
    return `${d} day${d > 1 ? "s" : ""} ago`;
  };

  const computedActivities = [
    ...(Array.isArray(schools) ? schools : []).map((s: any) => ({
      id: `school-${s.id}`,
      type: "school",
      name: s.name,
      timestamp: s.updatedAt || s.createdAt,
    })),
    ...(Array.isArray(courses) ? courses : []).map((c: any) => ({
      id: `course-${c.id}`,
      type: "course",
      name: c.title,
      timestamp: c.updatedAt || c.createdAt,
    })),
    ...(Array.isArray(lessonPlans) ? lessonPlans : []).map((l: any) => ({
      id: `lesson-${l.id}`,
      type: "lesson",
      name: l.lessonObjective?.substring(0, 50) || "Lesson plan",
      timestamp: l.updatedAt || l.createdAt,
    })),
  ]
    .filter((a) => a.timestamp)
    .sort(
      (a, b) => new Date(b.timestamp as string).getTime() - new Date(a.timestamp as string).getTime(),
    )
    .slice(0, 5);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Dashboard Overview
        </h2>
        <p className="text-gray-600">
          Welcome to your teaching dashboard. Here's a summary of your data.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <School className="mr-2 h-5 w-5 text-blue-600" />
              Schools
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{Array.isArray(schools) ? schools.length : 0}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/schools')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Add School
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <BookOpen className="mr-2 h-5 w-5 text-blue-600" />
              Courses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{Array.isArray(courses) ? courses.length : 0}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/courses')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Add Course
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium flex items-center">
              <FileText className="mr-2 h-5 w-5 text-blue-600" />
              Lesson Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{Array.isArray(lessonPlans) ? lessonPlans.length : 0}</p>
          </CardContent>
          <CardFooter>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
              onClick={() => navigate('/lesson-planning')}
            >
              <PlusCircle className="mr-2 h-4 w-4" /> Create Lesson
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Quick Actions
        </h3>
        <div className="flex flex-wrap gap-3">
          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/schools')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> New School
          </Button>
          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/courses')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> New Course
          </Button>

          <Button 
            className="bg-green-500 hover:bg-green-600 text-white"
            onClick={() => navigate('/lesson-planning')}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> New Lesson Plan
          </Button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Recent Activity
        </h3>
        <Card>
          <CardContent className="p-0">
            {computedActivities.length === 0 ? (
              <div className="p-6 text-sm text-gray-500">No recent activity yet</div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {computedActivities.map((activity) => (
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
                        {formatRelative(activity.timestamp as string)}
                      </p>
                    </div>
                    <Activity className="h-4 w-4 text-gray-400" />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

    </div>
  );
};

// Wrapper that avoids calling useNavigate when no router is present
const DashboardWithRouter = (props: DashboardProps) => {
  const navigate = useNavigate();
  return <DashboardContent {...props} navigate={(to: string) => navigate(to)} />;
};

const DashboardNoRouter = (props: DashboardProps) => {
  const navigate = (to: string) => {
    window.location.href = to;
  };
  return <DashboardContent {...props} navigate={navigate} />;
};

const Dashboard = (props: DashboardProps) => {
  const inRouter = useInRouterContext();
  return inRouter ? (
    <DashboardWithRouter {...props} />
  ) : (
    <DashboardNoRouter {...props} />
  );
};

export default Dashboard;