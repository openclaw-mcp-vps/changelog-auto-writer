import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Auto-Writer — AI Changelogs from Git Commits",
  description: "Generate polished changelogs from your git history automatically using AI. Connect GitHub or GitLab, filter commits, and publish in seconds."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0642b835-a20d-4ba3-8b11-6e9fcd2d0341"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
