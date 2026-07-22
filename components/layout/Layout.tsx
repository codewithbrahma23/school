// components/layout/Layout.tsx
"use client";

import { useState, useEffect } from "react";
import {
  FluentProvider,
  webLightTheme,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import Sidebar from "./Sidebar";
import Header from "./Header";
import type { LayoutProps } from "@/types";

const useStyles = makeStyles({
  root: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: tokens.colorNeutralBackground2,
  },
  main: {
    flex: 1,
    marginLeft: "240px",
    transition: "margin-left 0.3s ease",
    "@media (max-width: 768px)": {
      marginLeft: 0,
    },
  },
  content: {
    padding: "24px",
    marginTop: "64px",
  },
});

export default function Layout({ children }: LayoutProps) {
  const styles = useStyles();

  // ✅ Check if we're on mobile (screen width <= 768px)
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(() => {
    // Only run in browser environment
    if (typeof window !== "undefined") {
      return window.innerWidth > 768; // Open on desktop, closed on mobile
    }
    return true; // Default for SSR
  });

  // ✅ Listen to window resize events
  useEffect(() => {
    const handleResize = () => {
      const isDesktop = window.innerWidth > 768;
      setIsSidebarOpen(isDesktop);
    };

    // Check on mount
    handleResize();

    // Add listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.root}>
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className={styles.main}>
          <Header toggleSidebar={toggleSidebar} />
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </FluentProvider>
  );
}
