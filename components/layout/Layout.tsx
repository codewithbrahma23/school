// components/layout/Layout.tsx
"use client";

import { useState } from "react";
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
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  return (
    <FluentProvider theme={webLightTheme}>
      <div className={styles.root}>
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        <div className={styles.main}>
          <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </FluentProvider>
  );
}
