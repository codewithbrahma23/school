// types/index.ts
import { ReactNode } from "react";

export interface LayoutProps {
  children: ReactNode;
}

export interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export interface HeaderProps {
  toggleSidebar: () => void;
}

export interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ fontSize?: number }>;
  color: string;
}

export interface Activity {
  student: string;
  action: string;
  time: string;
  status: "completed" | "pending" | "warning" | "success";
}

export interface RecentActivityProps {
  activities: Activity[];
}
