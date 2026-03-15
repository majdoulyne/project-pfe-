/*"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Theme = "light" | "dark";
type ThemeContextType = { theme: Theme; toggleTheme: () => void };

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Get theme from localStorage or system preference
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = (savedTheme as Theme) || (prefersDark ? "dark" : "light");
    
    setTheme(initialTheme);
    updateTheme(initialTheme);
    setIsMounted(true);
  }, []);

  // Update DOM when theme changes
  useEffect(() => {
    if (isMounted) {
      updateTheme(theme);
    }
  }, [theme, isMounted]);

  const updateTheme = (newTheme: Theme) => {
    const htmlElement = document.documentElement;
    
    // Set data-theme attribute for DaisyUI
    htmlElement.setAttribute("data-theme", newTheme);
    
    // Set/remove dark class for Tailwind
    if (newTheme === "dark") {
      htmlElement.classList.add("dark");
    } else {
      htmlElement.classList.remove("dark");
    }
    
    // Save to localStorage
    localStorage.setItem("theme", newTheme);
    
    // Set document color scheme
    document.documentElement.style.colorScheme = newTheme;
  };

  const toggleTheme = () => {
    console.log("Toggle theme clicked"); // Debug log
    setTheme(prevTheme => {
      const newTheme = prevTheme === "dark" ? "light" : "dark";
      console.log("Switching from", prevTheme, "to", newTheme); // Debug log
      return newTheme;
    });
  };

  // Prevent hydration mismatch by rendering a consistent value
  return (
    <ThemeContext.Provider value={{ theme: isMounted ? theme : "light", toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be inside ThemeProvider");
  return context;
};*/