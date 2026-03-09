import { createPublicClient } from "@/lib/supabase/public";
import Link from "next/link";
import { notFound } from "next/navigation";

const subjectColors: Record<string, string> = {
  mathematics: "bg-blue-50 text-blue-700",
  english: "bg-violet-50 text-violet-700",
  science: "bg-emerald-50 text-emerald-700",
  history: "bg-amber-50 text-amber-700",
  geography: "bg-teal-50 text-teal-700",
  "health-pe": "bg-rose-50 text-rose-700",
  arts: "bg-pink-50 text-pink-700",
  technologies: "bg-slate-100 text-slate-700",
};

const typeLabels: Record<string, string> = {
  lesson: "Lesson",
  planner: "Unit Planner",
  worksheet: "Worksheet",
  assessment: "Assessment",
  resource_pack: "Resource Pack",
};

export default async function ResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = createPublicClient();

  const { data: resource } = await supabase
    .from("resources")
    .select(`
      *,
      subjects (name, slug),
      profiles (full_name),
      reviews (rating, comment, created_at, reviewer_name, profiles (full_name))
    `)
    .eq("id", id)
    .eq("is_published", true)
    .single();

  if (!resource) notFound();

  const subjectData = Array.isArray(resource.subjects) ? resource.subjects[0] : resource.subjects;
  const colorClass = subjectColors[subjectData?.slug ?? ""] ?? "bg-slate-100 text-slate-700";

  const avgRating =
    resource.reviews.length
      ? (resource.reviews.reduce((s: number, r: { rating: number }) => s + r.rating, 0) / resource.reviews.length).toFixed(1)
      : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <div className="text-sm text-slate-400 mb-8 flex items-center gap-2">
        <Link href="/browse" className="hover:text-blue-600 transition-colors">Browse</Link>
        <span>›</span>
        <span>{subjectData?.name}</span>
        <span>›</span>
        <span className="text-slate-600 truncate max-w-xs">{resource.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colorClass}`}>
              {subjectData?.name}
            </span>
            {resource.year_level && (
              <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">Year {resource.year_level}</span>
            )}
            <span className="text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full capitalize">
              {typeLabels[resource.resource_type] ?? resource.resource_type}
            </span>
            {resource.version_number > 1 && (
              <span className="text-xs text-slate-400 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full">
                v{resource.version_number}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight leading-snug">
            {resource.title}
          </h1>

          {avgRating && (
            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-base ${i < Math.round(parseFloat(avgRating)) ? "text-amber-400" : "text-slate-200"}`}>★</span>
                ))}
              </div>
              <span className="font-semibold text-slate-800 text-sm">{avgRating}</span>
              <span className="text-slate-400 text-sm">({resource.reviews.length} {resource.reviews.length === 1 ? "review" : "reviews"})</span>
            </div>
          )}

          {resource.description && (
            <div className="bg-slate-50 rounded-2xl p-5 mb-6">
              <p className="text-slate-600 leading-relaxed text-sm">{resource.description}</p>
            </div>
          )}

          {resource.curriculum_codes?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">Curriculum Codes</h3>
              <div className="flex flex-wrap gap-2">
                {resource.curriculum_codes.map((code: string) => (
                  <span key={code} className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-lg font-mono">
                    {code}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Differentiation */}
          <div className="mb-10">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Differentiated Versions</h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Foundation", sub: "Low ability", url: resource.file_url_low, color: "border-emerald-200 bg-emerald-50", badge: "text-emerald-600" },
                { label: "Core", sub: "Middle ability", url: resource.file_url_mid, color: "border-blue-200 bg-blue-50", badge: "text-blue-600" },
                { label: "Extension", sub: "High ability", url: resource.file_url_high, color: "border-violet-200 bg-violet-50", badge: "text-violet-600" },
              ].map(({ label, sub, url, color, badge }) => (
                <div
                  key={label}
                  className={`border rounded-xl p-4 text-center ${url ? color : "border-dashed border-slate-200 bg-slate-50 opacity-50"}`}
                >
                  <div className={`text-xs font-bold mb-0.5 ${badge}`}>{label}</div>
                  <div className="text-xs text-slate-400">{sub}</div>
                  {url && <div className="text-xs text-slate-500 mt-1.5 font-medium">Available ✓</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-5">Teacher Reviews</h3>
            {resource.reviews.length === 0 ? (
              <div className="text-center py-10 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-slate-400 text-sm">No reviews yet. Subscribe to leave the first one.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {resource.reviews.map((review: {
                  rating: number;
                  comment: string;
                  reviewer_name?: string;
                  profiles?: { full_name: string } | null;
                }, i: number) => {
                  const displayName = review.reviewer_name ?? review.profiles?.full_name ?? "Anonymous";
                  return (
                    <div key={i} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 text-xs font-bold flex items-center justify-center">
                            {displayName[0].toUpperCase()}
                          </div>
                          <span className="text-sm font-semibold text-slate-800">{displayName}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <span key={j} className={`text-sm ${j < review.rating ? "text-amber-400" : "text-slate-200"}`}>★</span>
                          ))}
                        </div>
                      </div>
                      {review.comment && <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="border border-slate-200 rounded-2xl p-6 sticky top-24 shadow-sm bg-white">
            <div className="text-center mb-5">
              <div className="text-3xl font-bold text-slate-900 mb-0.5">$12</div>
              <div className="text-xs text-slate-400">per month · cancel anytime</div>
            </div>
            <Link
              href="/signup?plan=individual"
              className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors mb-3 shadow-sm shadow-blue-200"
            >
              Start free trial
            </Link>
            <Link
              href="/pricing"
              className="block w-full text-center text-sm text-slate-400 hover:text-blue-600 transition-colors"
            >
              View all plans
            </Link>

            <hr className="my-5 border-slate-100" />

            <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
              {["Full download access", "All 3 differentiated versions", "New resources weekly", "Cancel anytime"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="text-blue-500 font-bold text-xs">✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <hr className="my-5 border-slate-100" />

            <dl className="space-y-2.5 text-xs">
              {resource.year_level && (
                <div className="flex justify-between">
                  <dt className="text-slate-400">Year level</dt>
                  <dd className="font-medium text-slate-700">Year {resource.year_level}</dd>
                </div>
              )}
              {resource.topic && (
                <div className="flex justify-between">
                  <dt className="text-slate-400">Topic</dt>
                  <dd className="font-medium text-slate-700">{resource.topic}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-slate-400">Type</dt>
                <dd className="font-medium text-slate-700">{typeLabels[resource.resource_type] ?? resource.resource_type}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Version</dt>
                <dd className="font-medium text-slate-700">v{resource.version_number}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
