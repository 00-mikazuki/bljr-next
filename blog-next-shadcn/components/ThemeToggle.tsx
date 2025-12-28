"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "./ui/switch";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // When mounted on client, now we can show the UI (to avoid hydration mismatch errors)
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="flex items-center space-x-2">
      <Sun className={`h-4 w-4 transition-colors ${theme === "light" ? "text-yellow-500" : "text-muted-foreground"}`} />
      <Switch checked={theme === "dark"} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
      <Moon className={`h-4 w-4 transition-colors ${theme === "dark" ? "text-blue-500" : "text-muted-foreground"}`} />
    </div>
  );
}