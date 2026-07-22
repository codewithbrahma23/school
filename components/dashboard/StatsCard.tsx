// components/dashboard/StatsCard.tsx
"use client";

import {
  Card,
  CardHeader,
  Text,
  makeStyles,
  tokens,
} from "@fluentui/react-components";
import { ArrowUpRegular, ArrowDownRegular } from "@fluentui/react-icons";
import type { StatsCardProps } from "@/types";

const useStyles = makeStyles({
  card: {
    transition: "all 0.3s ease",
    "&:hover": {
      transform: "scale(1.02)",
      boxShadow: tokens.shadow2Brand, // ✅ Fixed: Changed from shadowBrand
    },
  },
  value: {
    fontSize: tokens.fontSizeHero800,
    fontWeight: tokens.fontWeightSemibold,
    margin: "4px 0",
  },
  change: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  changePositive: {
    color: tokens.colorStatusSuccessForeground1,
  },
  changeNegative: {
    color: tokens.colorStatusDangerForeground1,
  },
});

export default function StatsCard({
  title,
  value,
  change,
  icon: Icon,
  color,
}: StatsCardProps) {
  const styles = useStyles();
  const isPositive = change.startsWith("+");

  return (
    <Card className={styles.card}>
      <CardHeader
        header={
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Text size={200}>{title}</Text>
            <div
              style={{
                backgroundColor: color,
                borderRadius: tokens.borderRadiusMedium,
                padding: "4px",
                width: "32px",
                height: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
              }}
            >
              <Icon fontSize={20} />
            </div>
          </div>
        }
      />
      <div>
        <div className={styles.value}>{value}</div>
        <div className={styles.change}>
          {isPositive ? (
            <ArrowUpRegular fontSize={16} />
          ) : (
            <ArrowDownRegular fontSize={16} />
          )}
          <Text
            className={
              isPositive ? styles.changePositive : styles.changeNegative
            }
          >
            {change} from last month
          </Text>
        </div>
      </div>
    </Card>
  );
}
