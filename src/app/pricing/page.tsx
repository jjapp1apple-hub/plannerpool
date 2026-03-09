import Link from "next/link";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "See what's available before committing.",
    features: [
      "Browse all resources",
      "Preview first page of any lesson",
      "Read ratings and reviews",
    ],
    cta: "Get started",
    href: "/signup",
    highlight: false,
  },
  {
    name: "Individual",
    price: "$12",
    period: "/ month",
    description: "Full access for one teacher. Cancel anytime.",
    features: [
      "Unlimited downloads",
      "Foundation, Core & Extension versions",
      "All subjects and year levels",
      "Submit your own adapted versions",
      "New resources added weekly",
    ],
    cta: "Start free trial",
    href: "/signup?plan=individual",
    highlight: true,
    badge: "Most popular",
  },
  {
    name: "School",
    price: "$250",
    period: "/ month",
    description: "Whole-school access for your entire staff.",
    features: [
      "Up to 50 teacher accounts",
      "Everything in Individual",
      "School admin dashboard",
      "Usage analytics",
      "Priority support",
    ],
    cta: "Contact us",
    href: "/contact",
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
          Simple, honest pricing
        </h1>
        <p className="text-slate-500 text-lg max-w-md mx-auto">
          No lock-in contracts. No hidden fees. Cancel anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-8 flex flex-col border transition-all ${
              plan.highlight
                ? "bg-blue-600 border-blue-600 shadow-2xl shadow-blue-200 scale-105 text-white"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            {plan.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full">
                {plan.badge}
              </div>
            )}

            <div className="mb-7">
              <h2 className={`text-sm font-semibold uppercase tracking-widest mb-3 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>
                {plan.name}
              </h2>
              <div className="flex items-end gap-1 mb-3">
                <span className={`text-5xl font-bold tracking-tight ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm mb-2 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>
                  {plan.period}
                </span>
              </div>
              <p className={`text-sm ${plan.highlight ? "text-blue-100" : "text-slate-500"}`}>
                {plan.description}
              </p>
            </div>

            <ul className="flex-1 space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-start gap-2.5 text-sm ${plan.highlight ? "text-blue-50" : "text-slate-600"}`}>
                  <span className={`mt-0.5 font-bold ${plan.highlight ? "text-blue-300" : "text-blue-500"}`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                plan.highlight
                  ? "bg-white text-blue-600 hover:bg-blue-50"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {plan.cta}
            </Link>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 text-sm text-slate-400">
        Need access across multiple schools?{" "}
        <Link href="#" className="text-blue-600 hover:underline font-medium">Talk to us about Enterprise pricing</Link>
      </div>

      {/* FAQ */}
      <div className="mt-20 border-t border-slate-100 pt-16">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">Common questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {[
            { q: "Can I cancel anytime?", a: "Yes. There are no lock-in contracts. Cancel from your dashboard at any time and you won't be charged again." },
            { q: "Is there a free trial?", a: "Yes — Individual subscribers get a 14-day free trial. No credit card needed to start." },
            { q: "What curriculum is this aligned to?", a: "All resources are aligned to the Australian Curriculum v9.0, organised by learning area and year level." },
            { q: "Can I share resources with colleagues?", a: "Individual plans are single-user. For whole-school access, the School plan covers up to 50 teachers." },
          ].map(({ q, a }) => (
            <div key={q}>
              <h3 className="font-semibold text-slate-800 mb-1.5">{q}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
