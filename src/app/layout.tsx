import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import NavbarWrapper from "@/components/NavbarWrapper";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PlannerPool — Curriculum-Aligned Lesson Plans for Teachers",
  description: "Ready-made, differentiated lesson plans and teaching resources aligned to curriculum. Built by teachers, for teachers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased bg-white text-slate-900`}>
        <NavbarWrapper />
        <main>{children}</main>
        <footer className="border-t border-slate-100 mt-24 py-12">
          <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
            <div className="font-semibold text-slate-700 text-base">PlannerPool</div>
            <p>© {new Date().getFullYear()} PlannerPool. Built by teachers, for teachers.</p>
            <div className="flex gap-5">
              <a href="/pricing" className="hover:text-slate-600 transition-colors">Pricing</a>
              <a href="/browse" className="hover:text-slate-600 transition-colors">Browse</a>
              <a href="#" className="hover:text-slate-600 transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
