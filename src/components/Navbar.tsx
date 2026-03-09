"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar({ isLoggedIn = false }: { isLoggedIn?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-b border-slate-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm group-hover:bg-blue-700 transition-colors">
            P
          </div>
          <span className="text-lg font-bold text-slate-800 tracking-tight">PlannerPool</span>
        </Link>

        <div className="hidden md:flex items-center gap-1 text-sm font-medium">
          <Link href="/browse" className="px-3 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Browse
          </Link>
          <Link href="/pricing" className="px-3 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
            Pricing
          </Link>
          <div className="w-px h-5 bg-slate-200 mx-2" />
          {isLoggedIn ? (
            <Link href="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="px-3 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                Log in
              </Link>
              <Link href="/signup" className="ml-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get started free
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-slate-50 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className={`w-5 h-0.5 bg-slate-600 transition-all mb-1.5 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <div className={`w-5 h-0.5 bg-slate-600 transition-all mb-1.5 ${menuOpen ? "opacity-0" : ""}`} />
          <div className={`w-5 h-0.5 bg-slate-600 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-100 px-4 py-4 flex flex-col gap-1 bg-white">
          <Link href="/browse" onClick={() => setMenuOpen(false)} className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Browse</Link>
          <Link href="/pricing" onClick={() => setMenuOpen(false)} className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Pricing</Link>
          <div className="border-t border-slate-100 my-2" />
          {isLoggedIn ? (
            <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium text-center">Dashboard</Link>
          ) : (
            <>
              <Link href="/login" onClick={() => setMenuOpen(false)} className="px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Log in</Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} className="bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium text-center">Get started free</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
