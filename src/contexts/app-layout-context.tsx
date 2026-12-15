import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AppLayoutContext } from "@/contexts/app-layout-hooks";

const STORAGE_KEY = "near-home.sidebar-collapsed";

function readCollapsed() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function AppLayoutProvider({ children }: { children: ReactNode }) {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(readCollapsed);
  const [isMobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(isSidebarCollapsed));
    } catch {
      // The preference just won't persist.
    }
  }, [isSidebarCollapsed]);

  // Cmd/Ctrl+B toggles the sidebar
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) {
        return;
      }
      if (event.key.toLowerCase() !== "b") return;
      event.preventDefault();
      setSidebarCollapsed((current) => !current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const value = useMemo(
    () => ({
      isSidebarCollapsed,
      toggleSidebar: () => setSidebarCollapsed((current) => !current),
      isMobileSidebarOpen,
      setMobileSidebarOpen,
    }),
    [isSidebarCollapsed, isMobileSidebarOpen],
  );

  return (
    <AppLayoutContext.Provider value={value}>
      {children}
    </AppLayoutContext.Provider>
  );
}
