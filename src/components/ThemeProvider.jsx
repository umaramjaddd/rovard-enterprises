"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";

const StorefrontThemeContext = createContext({
  theme: "light",
  isDark: false,
  toggleTheme: () => {},
});

export function useStorefrontTheme() {
  return useContext(StorefrontThemeContext);
}

export default function ThemeProvider({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  // Locked to the single #9B1218 crimson & black storefront theme
  const activeTheme = "light";

  return (
    <StorefrontThemeContext.Provider
      value={{
        theme: activeTheme,
        isDark: false,
        toggleTheme: () => {},
      }}
    >
      <div
        data-storefront-theme={isAdmin ? undefined : activeTheme}
        className={
          isAdmin
            ? "min-h-screen bg-white text-slate-900"
            : "min-h-screen bg-[var(--sf-bg)] text-[var(--sf-text)] transition-colors duration-500"
        }
      >
        {children}
      </div>
    </StorefrontThemeContext.Provider>
  );
}
