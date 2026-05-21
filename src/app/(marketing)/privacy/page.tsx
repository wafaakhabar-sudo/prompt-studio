export const metadata = {
  title: "Privacy Policy — Prompt Studio",
};

const SECTIONS = [
  {
    title: "Information we collect",
    body: "When you create an account, we collect your name and email address. When you use the Studio, your uploaded image is transmitted to our AI inference endpoint but is never stored on our servers or logged in any database. We collect standard server logs (IP address, request timestamps, status codes) for operational purposes only.",
  },
  {
    title: "How we use your information",
    body: "Your email address is used to send transactional emails (account creation, password reset, billing receipts). We do not use your email for marketing without explicit opt-in consent. We do not sell or share your personal data with third parties for advertising purposes.",
  },
  {
    title: "Image data",
    body: "Images you upload to the Studio are processed in real-time and immediately discarded after the prompt is generated. We do not store, retain, index, or train any models on your uploaded images. The only data we persist is the generated prompt text (for Pro and Team plan history features), and only if you have an active account.",
  },
  {
    title: "Third-party services",
    body: "We use Cloudflare for AI inference and CDN services. Your uploaded images are transmitted to Cloudflare's edge network for processing, subject to Cloudflare's privacy policy. We use Stripe for payment processing — your payment details are handled entirely by Stripe and are never stored by Prompt Studio.",
  },
  {
    title: "Cookies",
    body: "We use essential session cookies to keep you logged in. We do not use third-party tracking cookies or behavioral advertising cookies. You can disable cookies in your browser, but this will prevent you from staying signed in.",
  },
  {
    title: "Data retention",
    body: "Account data is retained as long as your account is active. If you delete your account, all associated data (email, prompt history) is permanently deleted within 30 days. Server logs are automatically purged after 90 days.",
  },
  {
    title: "Your rights",
    body: "You have the right to access, correct, or delete the personal data we hold about you. To exercise these rights, contact us at privacy@promptstudio.ai. For users in the EU/UK, additional rights under GDPR/UK GDPR apply, including the right to data portability and the right to lodge a complaint with your local supervisory authority.",
  },
  {
    title: "Contact",
    body: "For privacy-related questions, contact us at privacy@promptstudio.ai. For general inquiries, use the contact form on our website.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="bg-zinc-950 min-h-screen">
      <section className="px-5 pt-24 pb-20 border-b border-zinc-900">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs text-indigo-400 uppercase tracking-widest mb-4">Legal</p>
          <h1 className="font-headline text-5xl font-black text-zinc-50 mb-4">Privacy Policy</h1>
          <p className="text-sm text-zinc-500">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="max-w-3xl mx-auto space-y-10">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="text-lg font-semibold text-zinc-100 mb-3">{s.title}</h2>
              <p className="text-zinc-400 leading-relaxed text-sm">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
