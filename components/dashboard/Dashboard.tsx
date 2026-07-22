// components/dashboard/Dashboard.tsx
"use client";

import {
  Card,
  CardHeader,
  CardPreview,
  Text,
  makeStyles,
  tokens,
  Button,
} from "@fluentui/react-components";
import {
  PeopleRegular,
  PersonRegular,
  BuildingRegular,
  MoneyRegular,
  DataTrendingRegular,
} from "@fluentui/react-icons";
import StatsCard from "./StatsCard";
import RecentActivity from "./RecentActivity";
import type { Activity } from "@/types";

const useStyles = makeStyles({
  root: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  header: {
    marginBottom: "8px",
  },
  title: {
    fontSize: tokens.fontSizeHero700,
    fontWeight: tokens.fontWeightSemibold,
  },
  subtitle: {
    color: tokens.colorNeutralForeground2,
    fontSize: tokens.fontSizeBase300,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "16px",
  },
  chartsGrid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "16px",
    "@media (max-width: 768px)": {
      gridTemplateColumns: "1fr",
    },
  },
  chartCard: {
    minHeight: "300px",
  },
});

const statsData = [
  {
    title: "Total Students",
    value: "1,234",
    change: "+12%",
    icon: PeopleRegular,
    color: tokens.colorBrandBackground,
  },
  {
    title: "Total Teachers",
    value: "48",
    change: "+4%",
    icon: PersonRegular,
    color: "#4CAF50",
  },
  {
    title: "Active Classes",
    value: "32",
    change: "+8%",
    icon: BuildingRegular,
    color: "#FF9800",
  },
  {
    title: "Revenue This Month",
    value: "$45,678",
    change: "+18%",
    icon: MoneyRegular,
    color: "#9C27B0",
  },
];

const recentActivities: Activity[] = [
  {
    student: "Sarah Johnson",
    action: "Enrolled in Grade 10",
    time: "2 hours ago",
    status: "completed",
  },
  {
    student: "Michael Chen",
    action: "Fee payment received",
    time: "4 hours ago",
    status: "success",
  },
  {
    student: "Emily Davis",
    action: "Transfer to Grade 8",
    time: "1 day ago",
    status: "pending",
  },
  {
    student: "James Wilson",
    action: "New admission form submitted",
    time: "2 days ago",
    status: "warning",
  },
  {
    student: "Amanda Lee",
    action: "Exam results updated",
    time: "2 days ago",
    status: "completed",
  },
];

export default function Dashboard() {
  const styles = useStyles();

  return (
    <div className={styles.root}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>
          Welcome back! Here&apos;s what&apos;s happening at Ujan Labs School
        </p>
      </div>

      <div className={styles.statsGrid}>
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className={styles.chartsGrid}>
        <Card className={styles.chartCard}>
          <CardHeader
            header={
              <Text weight="semibold" size={400}>
                Attendance Overview
              </Text>
            }
            description={<Text size={200}>Weekly attendance trends</Text>}
          />
          <CardPreview>
            <div
              style={{
                padding: "16px",
                height: "250px",
                display: "flex",
                alignItems: "flex-end",
                gap: "8px",
              }}
            >
              {[75, 82, 78, 90, 85, 70, 88].map((height, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      height: `${height}px`,
                      width: "100%",
                      backgroundColor: tokens.colorBrandBackground,
                      borderRadius: tokens.borderRadiusSmall,
                      transition: "all 0.3s ease",
                      minHeight: "20px",
                      opacity: 0.7 + (height / 100) * 0.3,
                    }}
                  />
                  <Text size={100} style={{ marginTop: "4px" }}>
                    W{i + 1}
                  </Text>
                </div>
              ))}
            </div>
          </CardPreview>
        </Card>

        <Card>
          <CardHeader
            header={
              <Text weight="semibold" size={400}>
                Recent Activity
              </Text>
            }
            description={<Text size={200}>Latest updates</Text>}
          />
          <CardPreview>
            <RecentActivity activities={recentActivities} />
          </CardPreview>
        </Card>
      </div>

      <Card>
        <CardHeader
          header={
            <Text weight="semibold" size={400}>
              Quick Actions
            </Text>
          }
          description={<Text size={200}>Common tasks</Text>}
        />
        <CardPreview>
          <div
            style={{
              padding: "16px",
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Button appearance="primary" icon={<PeopleRegular />}>
              Add Student
            </Button>
            <Button appearance="secondary" icon={<PersonRegular />}>
              Add Teacher
            </Button>
            <Button appearance="outline" icon={<BuildingRegular />}>
              Create Class
            </Button>
            <Button appearance="outline" icon={<DataTrendingRegular />}>
              Generate Report
            </Button>
          </div>
        </CardPreview>
      </Card>
    </div>
  );
}
