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
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#1aae39] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#c8c4be] dark:text-[#3a3835] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export default function PricingPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      {/* Header */}
      <section className="px-5 pt-20 pb-16 text-center border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-2xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">Pricing</p>
          <h1 className="text-5xl sm:text-[56px] font-semibold tracking-[-1px] text-[#1a1a1a] dark:text-[#f0eeec] leading-[1.1] mb-6">
            Simple, transparent
            <br />
            <span className="text-[#787671] dark:text-[#7a7773]">pricing.</span>
          </h1>
          <p className="text-[18px] text-[#5d5b54] dark:text-[#9a9791] leading-[1.5]">
            Start free. Upgrade when you need more. No hidden fees, no long-term contracts.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="px-5 py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-[12px] p-8 flex flex-col ${
                plan.highlight
                  ? "bg-[#f6f5f4] dark:bg-[#1a1a1a] border-2 border-[#5645d4]"
                  : "bg-white dark:bg-[#161616] border border-[#e5e3df] dark:border-[#2a2827]"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-[#5645d4] px-[10px] py-[4px] text-[13px] font-semibold text-white">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-[11px] font-semibold text-[#a4a097] dark:text-[#5d5a57] uppercase tracking-[1px] mb-3">{plan.name}</h2>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl font-semibold text-[#1a1a1a] dark:text-[#f0eeec] tracking-[-1px]">{plan.price}</span>
                  <span className="text-sm text-[#787671] dark:text-[#7a7773]">/{plan.period}</span>
                </div>
                <p className="text-sm text-[#787671] dark:text-[#7a7773]">{plan.description}</p>
              </div>

              <Link
                href={plan.href}
                className={`h-[44px] rounded-[8px] font-medium text-sm transition-colors inline-flex items-center justify-center mb-8 ${
                  plan.highlight
                    ? "bg-[#5645d4] hover:bg-[#4534b3] text-white"
                    : "border border-[#c8c4be] dark:border-[#3a3835] text-[#1a1a1a] dark:text-[#f0eeec] hover:bg-[#f6f5f4] dark:hover:bg-[#1e1c1a]"
                }`}
              >
                {plan.cta}
              </Link>

              <div className="flex-1 space-y-3">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <CheckIcon />
                    <span className="text-sm text-[#37352f] dark:text-[#e0dedb]">{f}</span>
                  </div>
                ))}
                {plan.missing.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <XIcon />
                    <span className="text-sm text-[#a4a097] dark:text-[#5d5a57]">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ nudge */}
      <section className="px-5 pb-20">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[#787671] dark:text-[#7a7773] text-sm">
            Questions about plans?{" "}
            <Link href="/faq" className="text-[#0075de] hover:text-[#005bab] underline underline-offset-4">
              Read the FAQ
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-[#0075de] hover:text-[#005bab] underline underline-offset-4">
              contact us
            </Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
