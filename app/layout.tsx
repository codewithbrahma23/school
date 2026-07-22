// app/layout.tsx
import "./globals.css";
import Layout from "@/components/layout/Layout";

export const metadata = {
  title: "Ujan Labs - School ERP",
  description: "School Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
