// components/layout/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { makeStyles, tokens, Text, Badge } from "@fluentui/react-components";
import {
  HomeRegular,
  PeopleRegular,
  PersonRegular,
  BuildingRegular,
  CalendarRegular,
  MoneyRegular,
  ChartMultipleRegular,
  SettingsRegular,
  Building24Regular, // ✅ Changed from BuildingSchoolRegular
  BookRegular,
  ClipboardLinkRegular,
  MailRegular,
  MegaphoneRegular,
} from "@fluentui/react-icons";
import type { SidebarProps } from "@/types";

const useStyles = makeStyles({
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "240px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderRight: `1px solid ${tokens.colorNeutralStroke1}`,
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.3s ease",
    zIndex: 1000,
    transform: "translateX(-100%)",
    "@media (min-width: 769px)": {
      transform: "translateX(0)",
    },
    "&.open": {
      transform: "translateX(0)",
    },
  },
  logo: {
    padding: "20px 24px",
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    width: "40px",
    height: "40px",
    backgroundColor: tokens.colorBrandBackground,
    borderRadius: tokens.borderRadiusMedium,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: tokens.colorNeutralForegroundInverted,
    fontSize: "20px",
    fontWeight: "bold",
  },
  nav: {
    flex: 1,
    padding: "16px 12px",
    overflowY: "auto",
  },
  navSection: {
    marginBottom: "16px",
  },
  navSectionTitle: {
    fontSize: tokens.fontSizeBase100,
    fontWeight: tokens.fontWeightSemibold,
    color: tokens.colorNeutralForeground2,
    padding: "8px 12px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: tokens.borderRadiusMedium,
    color: tokens.colorNeutralForeground1,
    textDecoration: "none",
    transition: "all 0.2s ease",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: tokens.colorNeutralBackground2,
      transform: "translateX(4px)",
    },
    "&.active": {
      backgroundColor: tokens.colorBrandBackground2,
      color: tokens.colorBrandForeground1,
      fontWeight: tokens.fontWeightSemibold,
    },
  },
  footer: {
    padding: "16px 24px",
    borderTop: `1px solid ${tokens.colorNeutralStroke1}`,
  },
});

interface NavItem {
  label: string;
  icon: React.ComponentType<{ fontSize?: number }>;
  href: string;
  badge?: string;
}

interface NavSection {
  section: string;
  items: NavItem[];
}

const menuItems: NavSection[] = [
  {
    section: "Overview",
    items: [{ label: "Dashboard", icon: HomeRegular, href: "/" }],
  },
  {
    section: "Management",
    items: [
      { label: "Students", icon: PeopleRegular, href: "/students" },
      { label: "Teachers", icon: PersonRegular, href: "/teachers" },
      { label: "Classes", icon: BuildingRegular, href: "/classes" },
      { label: "Subjects", icon: BookRegular, href: "/subjects" },
    ],
  },
  {
    section: "Operations",
    items: [
      { label: "Attendance", icon: CalendarRegular, href: "/attendance" },
      { label: "Fees", icon: MoneyRegular, href: "/fees" },
      { label: "Exams", icon: ClipboardLinkRegular, href: "/exams" },
      { label: "Reports", icon: ChartMultipleRegular, href: "/reports" },
    ],
  },
  {
    section: "Communication",
    items: [
      { label: "Messages", icon: MailRegular, href: "/messages" },
      {
        label: "Announcements",
        icon: MegaphoneRegular,
        href: "/announcements",
      },
    ],
  },
];

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const styles = useStyles();
  const pathname = usePathname();

  const handleItemClick = () => {
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <div className={`${styles.sidebar} ${isOpen ? "open" : ""}`}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>U</div>
        <div>
          <Text weight="semibold" size={400}>
            Ujan Labs
          </Text>
          <Text
            size={100}
            style={{ display: "block", color: tokens.colorNeutralForeground2 }}
          >
            School ERP
          </Text>
        </div>
      </div>

      <nav className={styles.nav}>
        {menuItems.map((section) => (
          <div key={section.section} className={styles.navSection}>
            <div className={styles.navSectionTitle}>{section.section}</div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.navItem} ${isActive ? "active" : ""}`}
                  onClick={handleItemClick}
                >
                  <Icon fontSize={20} />
                  <Text size={200}>{item.label}</Text>
                  {item.badge && (
                    <Badge
                      appearance="filled"
                      color="brand"
                      size="small"
                      style={{ marginLeft: "auto" }}
                    >
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link
          href="/settings"
          className={styles.navItem}
          onClick={handleItemClick}
        >
          <SettingsRegular fontSize={20} />
          <Text size={200}>Settings</Text>
        </Link>
      </div>
    </div>
  );
}
