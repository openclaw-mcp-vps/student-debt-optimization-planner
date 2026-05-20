import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Debt Optimization Planner",
  description: "Optimize student loan repayment strategies to minimize total interest paid."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="643bd69d-607a-4e77-a812-c0213cbac79c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
