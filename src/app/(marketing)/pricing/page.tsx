import Link from "next/link";

export const metadata = {
  title: "Pricing — Prompt Studio",
};

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out Prompt Studio.",
    cta: "Start for free",
    href: "/sign-up",
    highlight: false,
    features: [
      "5 image analyses per day",
      "JPG, PNG, WebP support",
      "All style presets",
      "Copy to clipboard",
      "Public gallery access",
    ],
    missing: ["Prompt history", "API access", "Priority processing"],
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "For artists and creators who use AI daily.",
    cta: "Get Pro",
    href: "/sign-up?plan=pro",
    highlight: true,
    features: [
      "Unlimited analyses",
      "JPG, PNG, WebP support",
      "All style presets",
      "Copy to clipboard",
      "Public gallery access",
      "30-day prompt history",
      "Priority processing",
      "Save to private gallery",
    ],
    missing: ["API access"],
  },
  {
    name: "Team",
    price: "$39",
    period: "per month",
    description: "For studios and teams building on top of Prompt Studio.",
    cta: "Get Team",
    href: "/sign-up?plan=team",
    highlight: false,
    features: [
      "Unlimited analyses",
      "All file types supported",
      "All style presets",
      "Copy to clipboard",
      "Public gallery access",
      "90-day prompt history",
      "Priority processing",
      "Private team gallery",
      "REST API access",
      "Webhook support",
      "Custom style presets",
    ],
    missing: [],
  },
];

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-zinc-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      {/* Header */}
      <section className="relative px-5 pt-24 pb-20 text-center border-b border-zinc-900 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(99,102,241,0.12),transparent)]" />
        <div className="relative max-w-2xl mx-auto">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-4">Pricing</p>
          <h1 className="font-headline text-5xl sm:text-6xl font-black text-zinc-50 leading-tight mb-6">
            Simple, transparent
            <br />
            <em className="not-italic text-zinc-500">pricing.</em>
          </h1>
          <p className="text-lg text-zinc-400">
            Start free. Upgrade when you need more. No hidden fees, no long-term contracts.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="px-5 py-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 flex flex-col ${
                plan.highlight
                  ? "bg-indigo-950/30 border-indigo-700/50 shadow-2xl shadow-indigo-950/50"
                  : "bg-zinc-900 border-zinc-800"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">{plan.name}</h2>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="font-headline text-5xl font-black text-zinc-50">{plan.price}</span>
                  <span className="text-sm text-zinc-500">/{plan.period}</span>
                </div>
                <p className="text-sm text-zinc-500">{plan.description}</p>
              </div>

              <Link
                href={plan.href}
                className={`h-11 rounded-xl font-semibold text-sm transition-colors inline-flex items-center justify-center mb-8 ${
                  plan.highlight
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25"
                    : "border border-zinc-700 text-zinc-200 hover:bg-zinc-800"
                }`}
              >
                {plan.cta}
              </Link>

              <div className="flex-1 space-y-3">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="text-sm text-zinc-300">{f}</span>
                  </div>
                ))}
                {plan.missing.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <XIcon />
                    <span className="text-sm text-zinc-600">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ nudge */}
      <section className="px-5 pb-24">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-zinc-500 text-sm">
            Questions about plans?{" "}
            <Link href="/faq" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
              Read the FAQ
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
              contact us
            </Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
