"use client";

import { useRef, useState } from "react";
import { Download, Moon, RotateCcw, Sun, Upload } from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SectionHeading,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";

export default function SettingsPage() {
  const {
    state,
    toggleTheme,
    resetDemoData,
    exportStateJson,
    importStateJson,
  } = useCareerApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const handleExport = () => {
    const json = exportStateJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "compass-crew-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Backup JSON downloaded.");
  };

  const handleImport = async (file?: File) => {
    if (!file) return;
    const text = await file.text();
    const res = importStateJson(text);
    setStatusMsg(res.message);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Preferences & Local Storage"
          title="Settings &amp; Data Backup"
          description="Everything is stored locally in your browser with zero backend servers or API keys."
        />

        {statusMsg && (
          <Badge tone="success" size="md">
            {statusMsg}
          </Badge>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Switch between clean Light mode and sleek Dark mode.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                variant="secondary"
                leftIcon={state.theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                onClick={toggleTheme}
              >
                {state.theme === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Backup &amp; Restore</CardTitle>
              <CardDescription>Export your profile, roadmap, and chat history as JSON.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2.5">
              <Button variant="primary" leftIcon={<Download className="h-4 w-4" />} onClick={handleExport}>
                Export JSON
              </Button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => handleImport(e.target.files?.[0])}
              />
              <Button
                variant="secondary"
                leftIcon={<Upload className="h-4 w-4" />}
                onClick={() => fileRef.current?.click()}
              >
                Import JSON
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Reset Demo Profile</CardTitle>
            <CardDescription>
              Restore default sample data (useful right before a fresh live demo presentation).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="danger"
              leftIcon={<RotateCcw className="h-4 w-4" />}
              onClick={() => {
                resetDemoData();
                setStatusMsg("Demo data restored successfully.");
              }}
            >
              Reset All Data to Demo
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
