import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import {
  Download,
  Upload,
  AlertTriangle,
  Database,
  HardDrive,
  Shield,
  Info,
} from "lucide-react";
import {
  useSchools,
  useCourses,
  useStudents,
  useLessonPlans,
} from "@/hooks/useLocalStorage";

const DataManagementFr = () => {
  const [schools] = useSchools();
  const [courses] = useCourses();
  const [students] = useStudents();
  const [lessonPlans] = useLessonPlans();
  const [importStatus, setImportStatus] = useState<string>("");

  const calculateStorageUsage = () => {
    const data = {
      schools,
      courses,
      students,
      lessonPlans,
    };
    const dataString = JSON.stringify(data);
    const bytes = new Blob([dataString]).size;
    const kb = bytes / 1024;
    const maxStorage = 5120; // 5MB in KB
    const percentage = (kb / maxStorage) * 100;
    return {
      used: kb.toFixed(2),
      percentage: Math.min(percentage, 100).toFixed(0),
    };
  };

  const handleExport = () => {
    const data = {
      schools,
      courses,
      students,
      lessonPlans,
      exportDate: new Date().toISOString(),
      version: "1.0",
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wtws-backup-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        // Write to all known keys (both wrapped hook format and raw format) for full compatibility
        const wrapValue = (val: any) => ({ value: val, timestamp: Date.now(), expiresAt: Date.now() + 3650*24*60*60*1000 });

        // Schools
        const schoolsVal = data["wtws-schools"]?.value ?? data["wtws-schools"] ?? data.schools;
        if (schoolsVal !== undefined) {
          localStorage.setItem("wtws-schools", JSON.stringify(wrapValue(schoolsVal)));
        }

        // Courses
        const coursesVal = data["wtws-courses"]?.value ?? data["wtws-courses"] ?? data.courses;
        if (coursesVal !== undefined) {
          localStorage.setItem("wtws-courses", JSON.stringify(wrapValue(coursesVal)));
        }

        // Students
        const studentsVal = data["wtws-students"]?.value ?? data["wtws-students"] ?? data.students;
        if (studentsVal !== undefined) {
          localStorage.setItem("wtws-students", JSON.stringify(wrapValue(studentsVal)));
        }

        // Lesson Plans
        const plansVal = data["wtws-lesson-plans"]?.value ?? data["wtws-lesson-plans"] ?? data.lessonPlans;
        if (plansVal !== undefined) {
          localStorage.setItem("wtws-lesson-plans", JSON.stringify(wrapValue(plansVal)));
        }

        // Restore ALL other keys from the export as-is (covers all remaining data)
        const knownHandled = new Set(["wtws-schools","wtws-courses","wtws-students","wtws-lesson-plans","schools","courses","students","lessonPlans"]);
        Object.keys(data).forEach((key) => {
          if (!knownHandled.has(key)) {
            localStorage.setItem(key, JSON.stringify(data[key]));
          }
        });

        setImportStatus("Données importées avec succès! Rechargement de la page...");
        setTimeout(() => {
          window.location.reload();
        }, 1500);
      } catch (error) {
        setImportStatus("Erreur: Fichier JSON invalide");
      }
    };
    reader.readAsText(file);
  };

  const storage = calculateStorageUsage();

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1877F2] mb-2">
          Gestion des Données
        </h1>
        <p className="text-gray-600">
          Exporter ou importer vos données d'enseignement
        </p>
      </div>

      {/* Actions rapides */}
      <p className="text-gray-700 mt-2">Ceci est une application de stockage local. Enregistrez votre travail en exportant après chaque utilisation.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
        <Button
          className="bg-green-500 hover:bg-green-600 text-white h-14 text-lg w-full"
          onClick={() =>
            document.getElementById("import-section")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Importer
        </Button>
        <Button
          className="bg-green-500 hover:bg-green-600 text-white h-14 text-lg w-full"
          onClick={() =>
            document.getElementById("export-section")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Exporter
        </Button>
      </div>

      <Alert className="mb-6 border-blue-200 bg-blue-50">
        <Info className="h-4 w-4 text-blue-600" />
        <h2 className="text-2xl md:text-3xl font-bold text-blue-900 mb-1">
          Qu'est-ce qu'une application de stockage local?
        </h2>
        <AlertDescription className="text-blue-800">
          <div className="mt-2 space-y-2">
            <p className="font-semibold">Applications de Stockage Local: Simple, Privé et Sécurisé</p>
            <p>
              Les applications de stockage local sont conçues pour garder vos données en sécurité et facilement accessibles. 
              Contrairement aux applications traditionnelles, il n'y a pas de connexion ou d'inscription—vous n'avez pas besoin 
              d'un nom d'utilisateur, d'un mot de passe ou d'un compte. Tout est stocké directement sur votre ordinateur.
            </p>
            <p>
              Les applications fonctionnent en utilisant le stockage local de votre navigateur. Cela signifie que vos données 
              restent sur votre appareil et ne le quittent jamais. Pour vous assurer que vos informations sont sauvegardées, 
              assurez-vous de ne pas effacer l'historique de votre navigateur ou les données du site. Tant que votre historique 
              reste intact, vos notes, devoirs ou autres données sauvegardées resteront accessibles.
            </p>
            <p>
              Pour faciliter les choses, vous pouvez utiliser un navigateur dédié pour ces applications et simplement vous 
              rappeler de ne jamais effacer votre historique sur ce navigateur.
            </p>
            <p>
              Si vous souhaitez sauvegarder vos données, vous pouvez facilement les exporter. L'exportation télécharge un 
              fichier sur votre ordinateur afin que vous puissiez enregistrer une copie avant d'effacer votre historique. 
              De même, si vous souhaitez déplacer vos données vers un autre appareil, exportez-les simplement depuis votre 
              appareil actuel, puis allez sur le nouvel appareil et cliquez sur importer pour charger vos données.
            </p>
            <p className="font-semibold">
              Pensez à l'exportation comme à votre bouton de sauvegarde. Il sauvegarde tout ce que vous avez fait et c'est 
              une bonne idée de le faire tous les quelques jours.
            </p>
            <p>
              Toutes ces actions—visualiser, exporter et importer—sont effectuées dans une zone spéciale de l'application 
              appelée Gestion des Données. Cette section vous donne un contrôle total sur vos informations sauvegardées tout 
              en les gardant complètement privées.
            </p>
            <p>
              Avec les applications de stockage local, vous obtenez une gestion de données simple, sécurisée et privée, 
              le tout sans avoir besoin d'un compte ou d'envoyer vos informations en ligne.
            </p>
          </div>
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="mr-2 h-5 w-5 text-[#1877F2]" />
              Informations de Stockage
            </CardTitle>
            <CardDescription>
              Comprendre comment vos données sont stockées et gérées
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Utilisation du Stockage</span>
                <span className="text-sm text-gray-500">{storage.percentage}%</span>
              </div>
              <Progress value={Number(storage.percentage)} className="h-2" />
              <p className="text-xs text-gray-500 mt-1">
                {storage.used} Ko utilisés
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-start">
                <HardDrive className="mr-2 h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="font-medium">Stockage Actuel:</p>
                  <p className="text-gray-600">Stockage Local du Navigateur</p>
                </div>
              </div>
              <div className="flex items-start">
                <Database className="mr-2 h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="font-medium">Persistance des Données:</p>
                  <p className="text-gray-600">
                    Vos données sont stockées localement sur cet appareil
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="mr-2 h-4 w-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="font-medium">Confidentialité:</p>
                  <p className="text-gray-600">
                    Toutes les données restent uniquement sur votre appareil
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="mr-2 h-5 w-5 text-orange-500" />
              Important
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Alert className="border-orange-200 bg-orange-50">
              <AlertTriangle className="h-4 w-4 text-orange-600" />
              <AlertDescription className="text-orange-800">
                Vos données seront effacées si vous effacez l'historique du navigateur. 
                Veuillez exporter périodiquement vos données.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card id="export-section">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Download className="mr-2 h-5 w-5 text-[#1877F2]" />
              Exporter les Données
            </CardTitle>
            <CardDescription>
              Télécharger vos données sous forme de fichier JSON pour sauvegarde
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Cela exportera toutes vos données d'enseignement incluant les écoles, 
              cours, étudiants et plans de leçons.
            </p>
            <div className="flex gap-2">
              <Button onClick={handleExport} className="bg-[#1877f2] text-white">Exporter JSON</Button>
              <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>Importer JSON</Button>
              <Button variant="outline" onClick={refreshAllLocalStorage}>Étendre conservation 10 ans</Button>
            </div>
          </CardContent>
        </Card>

        <Card id="import-section">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Upload className="mr-2 h-5 w-5 text-[#1877F2]" />
              Importer les Données
            </CardTitle>
            <CardDescription>
              Restaurer les données à partir d'un fichier JSON précédemment exporté
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Sélectionnez un fichier JSON précédemment exporté pour restaurer vos données.
            </p>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="h-8 w-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-600">
                  Cliquez pour télécharger ou glissez-déposez
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  Fichiers JSON uniquement
                </span>
              </label>
            </div>
            {importStatus && (
              <Alert className="mt-4">
                <AlertDescription>{importStatus}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataManagementFr;