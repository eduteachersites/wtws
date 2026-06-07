import React from "react";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface GradeSelectProps {
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  locale?: "en" | "fr";
  className?: string;
}

const GRADES = [
  "K",
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "11",
  "12",
];

export default function GradeSelect({
  value = "",
  onChange = () => {},
  required = false,
  locale = "en",
  className = "",
}: GradeSelectProps) {
  const label = locale === "fr" ? "Niveau scolaire *" : "Grade *";
  const placeholder = locale === "fr" ? "Sélectionner un niveau" : "Select grade";

  return (
    <div className={`bg-white w-full ${className}`}>
      <div className="space-y-2">
        <Label htmlFor="grade">{label}</Label>
        <Select value={value} onValueChange={(val) => onChange(val)} required={required}>
          <SelectTrigger id="grade" className="w-full">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {GRADES.map((g) => (
              <SelectItem key={g} value={g}>
                {g}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}