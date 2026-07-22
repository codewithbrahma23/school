// components/layout/Header.tsx
"use client";

import { useState } from "react";
import {
  makeStyles,
  tokens,
  Button,
  Input,
  Badge,
  Avatar,
  Menu,
  MenuTrigger,
  MenuPopover,
  MenuList,
  MenuItem,
  Tooltip,
  Text,
} from "@fluentui/react-components";
import {
  SearchRegular,
  AlertRegular, // ✅ Changed from BellRegular
  PersonRegular,
  SettingsRegular,
  SignOutRegular,
  NavigationRegular, // ✅ Changed from MenuRegular
} from "@fluentui/react-icons";
import type { HeaderProps } from "@/types";

const useStyles = makeStyles({
  header: {
    position: "fixed",
    top: 0,
    right: 0,
    left: 0,
    height: "64px",
    backgroundColor: tokens.colorNeutralBackground1,
    borderBottom: `1px solid ${tokens.colorNeutralStroke1}`,
    display: "flex",
    alignItems: "center",
    padding: "0 24px",
    zIndex: 999,
    marginLeft: "240px",
    transition: "margin-left 0.3s ease",
    "@media (max-width: 768px)": {
      marginLeft: 0,
    },
  },
  menuButton: {
    display: "none",
    "@media (max-width: 768px)": {
      display: "block",
      marginRight: "16px",
    },
  },
  search: {
    flex: 1,
    maxWidth: "400px",
    marginRight: "24px",
    "@media (max-width: 768px)": {
      display: "none",
    },
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginLeft: "auto",
  },
  notificationBadge: {
    marginLeft: "-8px",
    marginTop: "-8px",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginLeft: "16px",
    paddingLeft: "16px",
    borderLeft: `1px solid ${tokens.colorNeutralStroke1}`,
  },
  userName: {
    display: "none",
    "@media (min-width: 640px)": {
      display: "block",
    },
  },
});

export default function Header({ toggleSidebar }: HeaderProps) {
  const styles = useStyles();
  const [notifications] = useState<number>(3);

  return (
    <header className={styles.header}>
      <Button
        className={styles.menuButton}
        appearance="subtle"
        icon={<NavigationRegular fontSize={20} />} // ✅ Changed from MenuRegular
        onClick={toggleSidebar}
      />

      <div className={styles.search}>
        <Input
          placeholder="Search students, teachers, classes..."
          contentBefore={<SearchRegular />}
          style={{ width: "100%" }}
        />
      </div>

      <div className={styles.actions}>
        <Tooltip content="Notifications" relationship="label">
          <Button appearance="subtle" icon={<AlertRegular fontSize={20} />}>
            {" "}
            {/* ✅ Changed from BellRegular */}
            <Badge
              className={styles.notificationBadge}
              appearance="filled"
              color="brand"
              size="small"
            >
              {notifications}
            </Badge>
          </Button>
        </Tooltip>

        <div className={styles.userInfo}>
          <div className={styles.userName}>
            <Text size={200} weight="semibold">
              Admin
            </Text>
            <Text
              size={100}
              style={{
                display: "block",
                color: tokens.colorNeutralForeground2,
              }}
            >
              School Administrator
            </Text>
          </div>

          <Menu>
            <MenuTrigger disableButtonEnhancement>
              <Button
                appearance="subtle"
                icon={<Avatar name="Admin User" color="brand" size={32} />}
              />
            </MenuTrigger>
            <MenuPopover>
              <MenuList>
                <MenuItem icon={<PersonRegular />}>Profile</MenuItem>
                <MenuItem icon={<SettingsRegular />}>Settings</MenuItem>
                <MenuItem icon={<SignOutRegular />}>Sign Out</MenuItem>
              </MenuList>
            </MenuPopover>
          </Menu>
        </div>
      </div>
    </header>
  );
}
