"use client";

import { useState } from "react";
import Link from "next/link";

type Subject = { name: string; slug: string };

type Resource = {
  id: string;
  title: string;
  description: string | null;
  year_level: number | null;
  topic: string | null;
  resource_type: string;
  subjects: { name: string; slug: string } | { name: string; slug: string }[] | null;
  reviews: { rating: number }[];
};

const subjectColors: Record<string, string> = {
  mathematics: "bg-blue-50 text-blue-700 border-blue-100",
  english: "bg-violet-50 text-violet-700 border-violet-100",
  science: "bg-emerald-50 text-emerald-700 border-emerald-100",
  history: "bg-amber-50 text-amber-700 border-amber-100",
  geography: "bg-teal-50 text-teal-700 border-teal-100",
  "health-pe": "bg-rose-50 text-rose-700 border-rose-100",
  arts: "bg-pink-50 text-pink-700 border-pink-100",
  technologies: "bg-slate-50 text-slate-700 border-slate-200",
};

const typeLabels: Record<string, string> = {
  lesson: "Lesson",
  planner: "Unit Planner",
  worksheet: "Worksheet",
  assessment: "Assessment",
  resource_pack: "Resource Pack",
};

function getSubject(subjects: Resource["subjects"]) {
  if (!subjects) return null;
  return Array.isArray(subjects) ? subjects[0] : subjects;
}

function avgRating(reviews: { rating: number }[]) {
  if (!reviews.length) return null;
  return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
}

export default function BrowseClient({ resources, subjects }: { resources: Resource[]; subjects: Subject[] }) {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [search, setSearch] = useState("");

  const filtered = resources.filter((r) => {
    const sub = getSubject(r.subjects);
    const matchSubject = !selectedSubject || sub?.slug === selectedSubject;
    const matchYear = !selectedYear || r.year_level === parseInt(selectedYear);
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase()) || r.topic?.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchYear && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Browse resources</h1>
        <p className="text-slate-500">Curriculum-aligned lesson plans, unit planners and teaching resources.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-8 p-4 bg-slate-50 rounded-2xl border border-slate-100">
        <input
          type="text"
          placeholder="Search by topic or keyword..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-300 placeholder-slate-400"
        />
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 text-slate-600 min-w-[160px]"
        >
          <option value="">All subjects</option>
          {subjects.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
        </select>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="border border-slate-200 bg-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 text-slate-600 min-w-[140px]"
        >
          <option value="">All year levels</option>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((y) => (
            <option key={y} value={y}>Year {y}</option>
          ))}
        </select>
      </div>

      {/* Result count */}
      {resources.length > 0 && (
        <p className="text-sm text-slate-400 mb-5">
          {filtered.length} {filtered.length === 1 ? "resource" : "resources"} found
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-slate-400">
          <div className="text-5xl mb-4">🔍</div>
          <p className="font-medium text-slate-500 mb-1">
            {resources.length === 0 ? "No resources published yet." : "No results found."}
          </p>
          <p className="text-sm">
            {resources.length === 0 ? "Check back soon — resources are being added." : "Try adjusting your search or filters."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((r) => {
            const sub = getSubject(r.subjects);
            const rating = avgRating(r.reviews);
            const colorClass = subjectColors[sub?.slug ?? ""] ?? "bg-slate-50 text-slate-700 border-slate-200";

            return (
              <Link
                key={r.id}
                href={`/resource/${r.id}`}
                className="group flex flex-col border border-slate-100 rounded-2xl p-5 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 transition-all bg-white"
              >
                <div className="flex items-start justify-between mb-3 gap-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${colorClass}`}>
                    {sub?.name ?? "General"}
                  </span>
                  {r.year_level && (
                    <span className="text-xs text-slate-400 whitespace-nowrap mt-0.5">Year {r.year_level}</span>
                  )}
                </div>

                <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug mb-2 flex-1">
                  {r.title}
                </h3>

                {r.description && (
                  <p className="text-xs text-slate-400 line-clamp-2 mb-4 leading-relaxed">{r.description}</p>
                )}

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-50">
                  <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-lg">
                    {typeLabels[r.resource_type] ?? r.resource_type}
                  </span>
                  {rating ? (
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-amber-400">★</span>
                      <span className="font-semibold text-slate-700">{rating}</span>
                      <span className="text-slate-300">·</span>
                      <span className="text-slate-400">{r.reviews.length} reviews</span>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-300">No reviews yet</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
