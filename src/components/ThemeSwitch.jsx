"use client";

import { Switch } from "@heroui/react";
import { useTheme } from "next-themes";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <Switch onChange={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {({ isSelected }) => (
        <>
          <Switch.Control
            className={`h-[31px] w-[51px] bg-slate-200 ${isSelected ? "bg-gray-900 shadow-[0_0_12px_rgba(6,182,212,0.5)]" : ""}`}
          >
            <Switch.Thumb
              className={`size-[27px] bg-slate-200 shadow-sm ${isSelected ? "ms-[22px] bg-gray-900 shadow-lg" : ""}`}
            >
              <Switch.Icon>
                {isSelected ? (
                  <MdDarkMode className="size-4 text-white" />
                ) : (
                  <MdLightMode className="size-4 text-black"/>
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        </>
      )}
    </Switch>
  );
}
