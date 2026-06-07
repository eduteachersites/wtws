import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Download, Upload, Info, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface DataManagementProps {
  onExport?: () => void;
  onImport?: (data: any) => void;
}

const DataManagement = ({
  onExport = () => {},
  onImport = () => {},
}: DataManagementProps) => {
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importStatus, setImportStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [exportStatus, setExportStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = useState<string>("");

  // Mock storage usage for demonstration
  const storageUsed = 0.23; // 23% of available storage used

  const handleExport = () => {
    setExportStatus("loading");

    try {
      // Get all data from localStorage
      const data = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          try {
            data[key] = JSON.parse(localStorage.getItem(key) || "");
          } catch {
            data[key] = localStorage.getItem(key);
          }
        }
      }

      // Create a JSON file and trigger download
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `wtws-data-${new Date().toISOString().split("T")[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setExportStatus("success");
      setStatusMessage("Data exported successfully!");
      onExport();

      // Reset status after 3 seconds
      setTimeout(() => {
        setExportStatus("idle");
        setStatusMessage("");
      }, 3000);
    } catch (error) {
      setExportStatus("error");
      setStatusMessage("Error exporting data. Please try again.");
      console.error("Export error:", error);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImportFile(e.target.files[0]);
    }
  };

  const handleImport = () => {
    if (!importFile) {
      setImportStatus("error");
      setStatusMessage("Please select a file to import");
      return;
    }

    setImportStatus("loading");

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const jsonData = JSON.parse(event.target?.result as string);

        // Store data in localStorage
        Object.keys(jsonData).forEach((key) => {
          localStorage.setItem(key, JSON.stringify(jsonData[key]));
        });

        setImportStatus("success");
        setStatusMessage("Data imported successfully!");
        onImport(jsonData);

        // Reset status after 3 seconds
        setTimeout(() => {
          setImportStatus("idle");
          setStatusMessage("");
        }, 3000);
      } catch (error) {
        setImportStatus("error");
        setStatusMessage(
          "Error importing data. Please check your file format.",
        );
        console.error("Import error:", error);
      }
    };

    reader.onerror = () => {
      setImportStatus("error");
      setStatusMessage("Error reading file. Please try again.");
    };

    reader.readAsText(importFile);
  };

  const handleExtendRetention = () => {
    try {
      const TEN_YEARS = 3650 * 24 * 60 * 60 * 1000;
      const now = Date.now();
      
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw);
          // If it's a wrapped object with expiresAt, refresh it
          if (parsed && typeof parsed === "object" && "value" in parsed) {
            parsed.expiresAt = now + TEN_YEARS;
            parsed.timestamp = now;
            localStorage.setItem(key, JSON.stringify(parsed));
          }
          // Plain values are already permanent; no change needed
        } catch {
          // Non-JSON value, leave as-is
        }
      }
      
      setStatusMessage("Storage retention extended to 10 years!");
      setTimeout(() => setStatusMessage(""), 3000);
    } catch (error) {
      console.error("Error extending retention:", error);
      setStatusMessage("Error extending retention. Please try again.");
    }
  };

  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold text-[#1877F2] mb-2">Data Management</h1>

      {/* Quick actions for short attention spans */}
      <p className="text-gray-700 mt-2">This is a local storage app. Save your work by exporting after each use.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
        <Button
          className="bg-green-500 hover:bg-green-600 text-white h-14 text-lg w-full"
          onClick={() =>
            document.getElementById("import-section")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Import
        </Button>
        <Button
          className="bg-green-500 hover:bg-green-600 text-white h-14 text-lg w-full"
          onClick={() =>
            document.getElementById("export-section")?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Export
        </Button>
      </div>

      {/* The "What are local storage apps" info should come after the quick actions */}
      <Card className="mb-8 border-[#1877F2]">
        <CardHeader>
          <h1 className="text-2xl font-bold text-[#1877F2] mb-4">
            What are local storage apps?
          </h1>
        </CardHeader>
        <CardContent className="space-y-4 text-gray-700">
          <div>
            <h2 className="text-xl font-semibold text-[#1877F2] mb-2">
              Local Storage Apps: Simple, Private, and Secure
            </h2>
            <p className="mb-4">
              Local storage apps are designed to keep your data safe and easy to access. Unlike traditional apps, there is no login or signup—you don't need a username, password, or account. Everything is stored directly on your computer.
            </p>
          </div>

          <p>
            The apps work by using your browser's local storage. This means your data stays on your device and never leaves it. To ensure your information is saved, make sure you don't clear your browser history or site data. As long as your history remains intact, your notes, assignments, or other saved data will remain accessible.
          </p>

          <p>
            To make it easy, you can use a dedicated browser for these apps and just remember to never clear your history on that browser.
          </p>

          <p>
            If you want to backup your data, you can easily export it. Exporting downloads a file to your computer so you can save a copy before clearing your history. Similarly, if you want to move your data to another device, simply export it from your current device, then go to the new device and click import to load your data.
          </p>

          <p className="font-semibold">
            Think of exporting as your save button. It saves everything you've been doing and it's a good idea to do it every few days.
          </p>

          <p>
            All these actions—viewing, exporting, and importing—are done in a special area of the app called Data Management. This section gives you full control over your saved information while keeping it completely private.
          </p>

          <p className="font-medium">
            With local storage apps, you get simple, secure, and private data management, all without needing an account or sending your information online.
          </p>
        </CardContent>
      </Card>

      <Separator className="my-8" />

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            Storage Information
          </CardTitle>
          <CardDescription>
            Understanding how your data is stored and managed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium">Storage Usage</span>
              <span className="text-sm font-medium">
                {Math.round(storageUsed * 100)}%
              </span>
            </div>
            <Progress value={storageUsed * 100} className="h-2" />
          </div>

          <div className="grid gap-4 mt-4">
            <div className="flex flex-col">
              <span className="font-medium">Current Storage:</span>
              <span className="text-gray-600">Local Browser Storage</span>
            </div>

            <div className="flex flex-col">
              <span className="font-medium">Data Persistence:</span>
              <span className="text-gray-600">
                Your data is stored locally on this device
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-medium">Privacy:</span>
              <span className="text-gray-600">
                All data remains on your device only
              </span>
            </div>
          </div>

          <Alert variant="destructive" className="mt-4">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Important</AlertTitle>
            <AlertDescription>
              Your data will be erased if you clear browser history. Please
              periodically export your data.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Export Section */}
        <Card id="export-section">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Data
            </CardTitle>
            <CardDescription>
              Download your data as a JSON file for backup
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              This will export all your teaching data including schools,
              courses, students, and lesson plans.
            </p>
          </CardContent>
          <CardFooter>
            <div className="flex flex-col gap-2 w-full">
              <Button onClick={handleExport} className="bg-[#1877f2] text-white w-full">
                Export JSON
              </Button>
              <Button variant="outline" onClick={handleExtendRetention} className="w-full">
                Extend Retention 10y
              </Button>
            </div>
          </CardFooter>
        </Card>

        {/* Import Section */}
        <Card id="import-section">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import Data
            </CardTitle>
            <CardDescription>
              Restore data from a previously exported JSON file
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Select a previously exported JSON file to restore your data.
              </p>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-3 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-500">JSON files only</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept=".json"
                    onChange={handleFileChange}
                  />
                </label>
              </div>
              {importFile && (
                <p className="text-sm text-gray-600">
                  Selected file: {importFile.name}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleImport}
              disabled={importStatus === "loading" || !importFile}
              className="w-full bg-[#42B72A] hover:bg-[#36A420]"
            >
              {importStatus === "loading" ? "Importing..." : "Import Data"}
            </Button>
          </CardFooter>
        </Card>
      </div>

      {statusMessage && (
        <div
          className={`mt-6 p-4 rounded-lg ${importStatus === "error" || exportStatus === "error" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"}`}
        >
          {statusMessage}
        </div>
      )}

      <Separator className="my-8" />

      <div className="text-sm text-gray-500">
        <h3 className="font-medium mb-2">About Data Management</h3>
        <p>
          The WTWS app uses your browser's local storage to save all your
          teaching data. This means your information stays on your device and is
          not sent to any servers. For your security and to prevent data loss,
          we recommend regularly exporting your data as a backup.
        </p>
      </div>
    </>
  );
};

export default DataManagement;