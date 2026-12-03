"use client";

import { Palette } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const STORAGE_KEY = "dashboard-palette";

const PALETTES = [
  { id: "default", name: "Default", swatch: "oklch(0.556 0 0)" },
  { id: "blue", name: "Blue", swatch: "oklch(0.546 0.245 262.881)" },
  { id: "violet", name: "Violet", swatch: "oklch(0.541 0.281 293.009)" },
  { id: "emerald", name: "Emerald", swatch: "oklch(0.508 0.118 165.612)" },
  { id: "rose", name: "Rose", swatch: "oklch(0.586 0.253 17.585)" },
  { id: "amber", name: "Amber", swatch: "oklch(0.555 0.163 48.998)" },
  { id: "teal", name: "Teal", swatch: "oklch(0.6 0.118 184.704)" },
  { id: "orange", name: "Orange", swatch: "oklch(0.646 0.222 41.116)" },
  { id: "fuchsia", name: "Fuchsia", swatch: "oklch(0.591 0.293 322.896)" },
  { id: "indigo", name: "Indigo", swatch: "oklch(0.511 0.262 276.966)" },
  { id: "slate", name: "Slate", swatch: "oklch(0.446 0.043 257.281)" },
] as const;

function isPalette(
  value: string | null,
): value is (typeof PALETTES)[number]["id"] {
  return PALETTES.some((palette) => palette.id === value);
}

export default function PaletteSwitcher() {
  const [palette, setPalette] = useState<string>("default");

  useEffect(() => {
    const stored = document.documentElement.dataset.palette ?? "default";
    setPalette(isPalette(stored) ? stored : "default");
  }, []);

  function applyPalette(next: string) {
    setPalette(next);

    if (next === "default") {
      delete document.documentElement.dataset.palette;
    } else {
      document.documentElement.dataset.palette = next;
    }

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable in private browsing modes.
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Change color palette">
          <Palette className="size-[1.2rem]" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Color palette</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          value={palette}
          onValueChange={applyPalette}
          aria-label="Color palette"
        >
          {PALETTES.map((item) => (
            <DropdownMenuRadioItem key={item.id} value={item.id}>
              <span
                aria-hidden="true"
                className="size-3 rounded-full ring-1 ring-foreground/20"
                style={{ backgroundColor: item.swatch }}
              />
              {item.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
