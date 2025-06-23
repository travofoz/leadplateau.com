"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
  theme: "dark",
  setTheme: () => null,
});

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "ui-theme",
}) {
  const [theme, setTheme] = useState(defaultTheme);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Load theme from localStorage on mount only once (not on theme change)
    const initTheme = () => {
      try {
        const savedTheme = localStorage.getItem(storageKey);
        if (savedTheme) {
          setTheme(savedTheme);
        }
      } catch (e) {
        console.warn("Failed to read theme from localStorage:", e);
      }
    };
    
    // Initialize theme only once on mount
    initTheme();
    
    // Setup listener for theme changes from other sources
    const handleThemeChange = (e) => {
      if (e.detail?.theme) {
        setTheme(e.detail.theme);
      }
    };
    
    window.addEventListener('themeChanged', handleThemeChange);
    
    return () => {
      window.removeEventListener('themeChanged', handleThemeChange);
    };
  }, [storageKey]); // Removed theme from dependency array
  
  // Apply theme class in a separate effect to prevent infinite loops
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    // Apply theme class
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    
    // Save theme to localStorage
    try {
      localStorage.setItem(storageKey, theme);
    } catch (e) {
      console.warn("Failed to save theme to localStorage:", e);
    }
  }, [theme, storageKey]);
  
  const value = {
    theme,
    setTheme,
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}