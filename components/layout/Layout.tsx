// components/layout/Layout.tsx
"use client";

import { useState, useEffect, useRef } from "react";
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

  // ✅ Start with false - sidebar closed by default
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // ✅ Use a ref to track if we've set initial state
  const hasSetInitialState = useRef<boolean>(false);

  // ✅ Handle window resize and initial state
  useEffect(() => {
    // ✅ Only run once to set initial state
    if (!hasSetInitialState.current) {
      hasSetInitialState.current = true;
      const isDesktop = window.innerWidth > 768;
      setIsSidebarOpen(isDesktop);
    }

    // ✅ Handle resize events
    const handleResize = () => {
      const isDesktop = window.innerWidth > 768;
      setIsSidebarOpen(isDesktop);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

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
