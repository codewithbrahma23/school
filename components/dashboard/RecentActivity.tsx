// components/dashboard/RecentActivity.tsx
"use client";

import { Text, Badge, makeStyles, tokens } from "@fluentui/react-components";
import {
  CheckmarkCircleRegular,
  ClockRegular,
  WarningRegular,
} from "@fluentui/react-icons";
import type { RecentActivityProps, Activity } from "@/types";

const useStyles = makeStyles({
  activityList: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    padding: "12px 0",
  },
  activityItem: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "8px 12px",
    borderRadius: tokens.borderRadiusMedium,
    backgroundColor: tokens.colorNeutralBackground2,
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: tokens.colorNeutralBackground3,
      transform: "translateX(4px)",
    },
  },
  activityInfo: {
    flex: 1,
  },
  activityTime: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase200,
  },
});

interface StatusConfig {
  color: "success" | "warning" | "danger";
  icon: React.ComponentType<{ fontSize?: number; color?: string }>;
}

const statusConfig: Record<Activity["status"], StatusConfig> = {
  completed: { color: "success", icon: CheckmarkCircleRegular },
  pending: { color: "warning", icon: ClockRegular },
  warning: { color: "danger", icon: WarningRegular },
  success: { color: "success", icon: CheckmarkCircleRegular },
};

export default function RecentActivity({ activities }: RecentActivityProps) {
  const styles = useStyles();

  return (
    <div className={styles.activityList}>
      {activities.map((activity, index) => {
        const config = statusConfig[activity.status];
        const StatusIcon = config.icon;
        const colorKey =
          `colorStatus${config.color.charAt(0).toUpperCase() + config.color.slice(1)}Foreground1` as keyof typeof tokens;

        return (
          <div
            key={index}
            className={styles.activityItem}
            style={
              {
                animation: `fadeInUp 0.3s ease ${index * 0.1}s`,
              } as React.CSSProperties
            }
          >
            <StatusIcon fontSize={20} color={tokens[colorKey]} />
            <div className={styles.activityInfo}>
              <Text weight="semibold" size={200}>
                {activity.student}
              </Text>
              <Text
                size={200}
                style={{
                  display: "block",
                  color: tokens.colorNeutralForeground2,
                }}
              >
                {activity.action}
              </Text>
            </div>
            <div style={{ textAlign: "right" }}>
              <Badge appearance="filled" color={config.color} size="small">
                {activity.status}
              </Badge>
              <div className={styles.activityTime}>{activity.time}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
