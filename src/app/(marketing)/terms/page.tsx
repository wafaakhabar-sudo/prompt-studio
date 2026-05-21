export const metadata = {
  title: "Terms of Service — Prompt Studio",
};

const SECTIONS = [
  {
    title: "Acceptance of terms",
    body: "By accessing or using Prompt Studio, you agree to be bound by these Terms of Service. If you do not agree, do not use the service. We may update these terms from time to time; continued use after changes are posted constitutes acceptance of the revised terms.",
  },
  {
    title: "Description of service",
    body: "Prompt Studio is an AI-powered tool that analyzes uploaded images and generates text prompts intended for use with AI art generation tools. The service is provided as-is, and the quality of generated prompts may vary based on image content, model capabilities, and other factors.",
  },
  {
    title: "Account registration",
    body: "You must create an account to access features beyond the Free plan. You are responsible for maintaining the security of your account credentials and for all activity that occurs under your account. You must provide accurate information at registration and keep it up to date.",
  },
  {
    title: "Acceptable use",
    body: "You agree not to upload images that contain illegal content, explicit sexual material, content that violates third-party intellectual property rights, or any material that is harmful, threatening, or abusive. You agree not to attempt to reverse-engineer, scrape, or abuse the service's API beyond your plan's stated rate limits.",
  },
  {
    title: "Intellectual property",
    body: "The generated prompts are provided for your personal and commercial use. Prompt Studio does not claim ownership over the text prompts generated from your images. You retain all rights to your uploaded images. Prompt Studio's branding, interface, and proprietary technology remain the intellectual property of Prompt Studio.",
  },
  {
    title: "Disclaimers",
    body: "The service is provided 'as is' without warranties of any kind, express or implied. We do not guarantee that generated prompts will produce specific results in any AI art tool. We are not responsible for the output of third-party AI art generators.",
  },
  {
    title: "Limitation of liability",
    body: "To the fullest extent permitted by law, Prompt Studio shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of the service. Our total liability to you shall not exceed the amount you paid us in the three months preceding the claim.",
  },
  {
    title: "Termination",
    body: "We reserve the right to suspend or terminate your account if you violate these terms. You may close your account at any time from your Dashboard settings. Upon termination, your access to paid features ends immediately, though your data will be retained for 30 days before permanent deletion.",
  },
  {
    title: "Contact",
    body: "For questions about these Terms, contact us at legal@promptstudio.ai or use the contact form on our website.",
  },
];

export default function TermsPage() {
  return (
    <div className="bg-white dark:bg-[#111111] min-h-screen">
      <section className="px-5 pt-20 pb-16 border-b border-[#e5e3df] dark:border-[#2a2827]">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-semibold text-[#5645d4] uppercase tracking-[1px] mb-4">Legal</p>
          <h1 className="text-5xl font-semibold tracking-[-0.5px] text-[#1a1a1a] dark:text-[#f0eeec] mb-4 leading-[1.15]">Terms of Service</h1>
          <p className="text-sm text-[#a4a097] dark:text-[#5d5a57]">Last updated: January 1, 2025</p>
        </div>
      </section>

      <section className="px-5 py-20">
        <div className="max-w-3xl mx-auto space-y-10">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="text-[18px] font-semibold text-[#1a1a1a] dark:text-[#f0eeec] mb-3 leading-[1.4]">{s.title}</h2>
              <p className="text-[#5d5b54] dark:text-[#9a9791] leading-[1.55] text-sm">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
