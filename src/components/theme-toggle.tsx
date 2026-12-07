"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe mounted check: server and first client render both
 * report `false`, so markup matches and the switch-in after hydration
 * is handled by React instead of a setState-in-effect pattern.
 */
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function ThemeToggle({ label }: { label: string }) {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  // `aria-pressed` reflects whether light mode is currently active.
  const isLight = mounted && resolvedTheme === "light";

  return (
    <Button
      variant="outline"
      size="icon"
      className="theme-toggle"
      type="button"
      aria-pressed={isLight}
      aria-label={label}
      title={label}
      onClick={() => setTheme(isLight ? "dark" : "light")}
    >
      {isLight ? (
        <Moon size={17} aria-hidden="true" />
      ) : (
        <Sun size={17} aria-hidden="true" />
      )}
    </Button>
  );
}
