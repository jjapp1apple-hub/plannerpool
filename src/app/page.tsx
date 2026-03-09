import Link from "next/link";

const subjects = [
  { name: "Mathematics", emoji: "📐", slug: "mathematics", color: "bg-blue-50 border-blue-100 text-blue-700 hover:bg-blue-100 hover:border-blue-200" },
  { name: "English", emoji: "📖", slug: "english", color: "bg-violet-50 border-violet-100 text-violet-700 hover:bg-violet-100 hover:border-violet-200" },
  { name: "Science", emoji: "🔬", slug: "science", color: "bg-emerald-50 border-emerald-100 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-200" },
  { name: "History", emoji: "🏛️", slug: "history", color: "bg-amber-50 border-amber-100 text-amber-700 hover:bg-amber-100 hover:border-amber-200" },
  { name: "Geography", emoji: "🌏", slug: "geography", color: "bg-teal-50 border-teal-100 text-teal-700 hover:bg-teal-100 hover:border-teal-200" },
  { name: "Health & PE", emoji: "🏃", slug: "health-pe", color: "bg-rose-50 border-rose-100 text-rose-700 hover:bg-rose-100 hover:border-rose-200" },
  { name: "Arts", emoji: "🎨", slug: "arts", color: "bg-pink-50 border-pink-100 text-pink-700 hover:bg-pink-100 hover:border-pink-200" },
  { name: "Technologies", emoji: "💻", slug: "technologies", color: "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300" },
];

const features = [
  {
    title: "Curriculum-aligned",
    description: "Every resource is mapped to Australian Curriculum codes so you always know what's covered and why.",
    icon: "✅",
    bg: "bg-blue-50",
  },
  {
    title: "Three ability levels",
    description: "Each lesson comes in Foundation, Core and Extension versions — no more staying back to differentiate.",
    icon: "🎯",
    bg: "bg-violet-50",
  },
  {
    title: "Built by real teachers",
    description: "Every resource is created and road-tested in real classrooms, not written by publishers.",
    icon: "👩‍🏫",
    bg: "bg-emerald-50",
  },
  {
    title: "Gets better over time",
    description: "Teachers review, adapt and contribute improved versions — so the library keeps getting sharper.",
    icon: "🌱",
    bg: "bg-amber-50",
  },
];

const testimonials = [
  {
    quote: "I used to spend every Sunday planning. Now I get to have a weekend again. PlannerPool has genuinely changed my work-life balance.",
    name: "Sarah Mitchell",
    role: "Year 5 Teacher, Melbourne",
  },
  {
    quote: "The differentiated versions are a game-changer. I used to spend hours adapting one lesson — now it's done before I even sit down.",
    name: "James O'Brien",
    role: "Year 3 Teacher, Brisbane",
  },
  {
    quote: "The resources actually work in real classrooms. They're written by teachers who understand what kids are like on a Tuesday afternoon.",
    name: "Priya Sharma",
    role: "Year 7 Teacher, Sydney",
  },
];

const stats = [
  { value: "500+", label: "Resources" },
  { value: "12", label: "Year levels" },
  { value: "8", label: "Subjects" },
  { value: "1,200+", label: "Teachers" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-24 md:py-32 px-4">
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "40px 40px"}} />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-200 text-xs font-medium px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Built for Australian teachers
          </div>

          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 tracking-tight">
            Great lessons,{" "}
            <span className="text-blue-400">ready to go.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Curriculum-aligned lesson plans, differentiated for every student.
            Stop spending Sundays planning — start spending them resting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <Link
              href="/browse"
              className="w-full sm:w-auto bg-blue-500 hover:bg-blue-400 text-white font-semibold px-7 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-blue-500/25 text-base"
            >
              Browse resources
            </Link>
            <Link
              href="/pricing"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-xl transition-all text-base backdrop-blur-sm"
            >
              See pricing
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl font-bold text-white">{s.value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Subject */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Browse by subject</h2>
            <p className="text-slate-500">Find resources organised by learning area and year level.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {subjects.map((s) => (
              <Link
                key={s.slug}
                href={`/browse?subject=${s.slug}`}
                className={`flex flex-col items-center gap-3 p-5 rounded-2xl border transition-all text-center group ${s.color}`}
              >
                <span className="text-3xl group-hover:scale-110 transition-transform">{s.emoji}</span>
                <span className="text-sm font-semibold">{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Why PlannerPool?</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Everything a teacher needs to plan confidently, without starting from scratch every week.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div key={f.title} className={`rounded-2xl p-6 ${f.bg}`}>
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-slate-800 mb-2 text-base">{f.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">What teachers are saying</h2>
            <p className="text-slate-500">Real feedback from real classrooms.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-amber-400 text-base">★</span>
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-5 italic">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="text-sm font-semibold text-slate-800">{t.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-2xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Ready to get your Sundays back?
          </h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join teachers who plan smarter, not harder.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/signup"
              className="bg-white text-blue-600 font-semibold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-base"
            >
              Start free trial
            </Link>
            <Link
              href="/browse"
              className="border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base"
            >
              Browse first
            </Link>
          </div>
          <p className="text-blue-200 text-xs mt-5">No credit card required · Cancel anytime</p>
        </div>
      </section>
    </div>
  );
}
