import Link from "next/link";
import Image from "next/image";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const team = [
  {
    name: "Mukisa Ben Ezra",
    role: "Technology & Architectural Lead",
    title: "Team Lead · Software Engineer",
    avatar: "/ezra.jpg",
    about: "Experienced project manager ensuring structured product development & technical alignment with business goals.",
  },
  {
    name: "Gihozo Patrick",
    role: "Data and Insights Lead",
    title: "Software Engineer",
    avatar: "/patrick.jpg",
    about: "Guides data collection and cleaning, market insights, performance tracking, and informed strategy.",
  },
  {
    name: "Gabeya Elizabeth",
    role: "Agricultural & User Expert",
    title: "Agriculturalist",
    avatar: "/gabeya.jpg",
    about: "Researcher, advising on crop data, mitigation measures, IPM, and country-specific permissible agro-practices.",
  },
];

const timeline = [
  { date: "Oct 2025", label: "Launch", text: "Launched CropWIT AI diagnostics." },
  { date: "Nov 2025", label: "Market testing", text: "Tested with farmers and dealers." },
  { date: "Dec 4, 2025", label: "Recognition", text: "3rd at Makerere COCIS AI Software & Systems Innovations Pitch Day." },
  { date: "Now", label: "Refinement", text: "Product, compliance, and legal refinement underway." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)]">
      {/* Hero snapshot */}
      <section className="relative isolate overflow-hidden px-6 pt-16 pb-14 sm:pt-20 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/40 dark:from-green-950/60 dark:via-black/20 dark:to-emerald-900/40" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">About CropWIT</p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">AI-powered plant health with real-world fulfillment.</h1>
          <p className="text-base sm:text-lg text-gray-700 dark:text-gray-200 max-w-3xl mx-auto">
            We help farmers detect pests and diseases early, prescribe compliant treatments, and buy from trusted dealers —so yields recover faster and safely.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="mailto:info@cropwit.africa" className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-500 transition-colors">
              Talk to us
            </Link>
            <Link href="/coming-soon" className="inline-flex items-center gap-2 rounded-full border border-green-600 px-5 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50 transition-colors">
              Media kit
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Promise */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto grid gap-6 lg:grid-cols-3">
          <div className="relative overflow-hidden rounded-2xl border border-green-200 dark:border-green-800 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
            <div className="relative p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Mission</p>
              <p className="mt-3 text-base text-gray-800 dark:text-gray-100">Cut crop losses by putting instant, transparent diagnostics and safe prescriptions in every farmer’s hand.</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-green-200 dark:border-green-800 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
            <div className="relative p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Promise</p>
              <p className="mt-3 text-base text-gray-800 dark:text-gray-100">IPM & Compliance-first guidance (PHI/REI, local best practices) plus clear where-to-buy paths through verified dealers.</p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-green-200 dark:border-green-800 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
            <div className="relative p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Impact</p>
              <p className="mt-3 text-base text-gray-800 dark:text-gray-100">Faster reaction times, lower losses, and higher income per hectare—backed by human support for edge cases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Origin */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/trust-bg-3.jpg')] bg-cover bg-center opacity-20 blur-[2px]" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 to-white/82 dark:from-black/72 dark:to-black/72" aria-hidden="true" />
        <div className="relative">
          <div className="px-6 py-12">
            <div className="max-w-6xl mx-auto space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Origin</p>
              <p className={`text-base text-gray-800 dark:text-gray-100 ${quicksand.className}`}>
                We began as a response to commercial farmers waiting on answers while facing avoidable losses, all due to limited access to expert guidance. This resulted in slow diagnoses, unclear prescriptions and eventual misuse of agro-inputs.<br />
                CropWIT pairs transparent AI, on-ground agronomy, and fulfillment so guidance is fast, compliant, and actually reachable.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="px-6 pb-12">
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="relative pb-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600 text-center sm:text-left sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:-top-1">Timeline</p>
              </div>
              <div className="relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-green-200 via-green-400 to-green-200" aria-hidden="true" />
                <div className="space-y-10">
                  {timeline.map((item, idx) => {
                    const isGold = item.date.startsWith("Dec");
                    const isLeft = idx % 2 === 0;
                    return (
                      <div key={item.date} className="relative grid sm:grid-cols-2 sm:items-start">
                        <span
                          className={`absolute left-1/2 top-1 h-3 w-3 -translate-x-1/2 ${isLeft ? "sm:-translate-x-5" : "sm:translate-x-5"} rounded-full border-2 ${isGold ? "border-amber-400 bg-amber-50" : "border-green-500 bg-white dark:bg-gray-900"} shadow`}
                          aria-hidden="true"
                        />
                        <div className={`${isLeft ? "sm:col-start-1 sm:pr-10 sm:flex sm:justify-end" : "sm:col-start-2 sm:pl-10 sm:flex sm:justify-start"}`}>
                          <div className={`relative overflow-hidden w-full max-w-xl rounded-2xl border ${isGold ? "border-amber-300" : "border-green-200 dark:border-green-800"} bg-white/60 dark:bg-white/5 backdrop-blur shadow-sm ${isGold ? "ring-2 ring-amber-200/60 animate-pulse" : ""}`}>
                            <div
                              className={`absolute inset-0 bg-gradient-to-br ${
                                isGold
                                  ? "from-amber-100/70 via-white/35 to-yellow-50/60 dark:from-amber-900/50 dark:via-black/35 dark:to-amber-800/50"
                                  : "from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40"
                              }`}
                              aria-hidden="true"
                            />
                            <div className="relative px-4 py-3">
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-semibold ${isGold ? "text-amber-500" : "text-green-700 dark:text-green-400"}`}>{item.date}</span>
                                {item.label && <span className={`text-xs font-semibold ${isGold ? "text-white" : "text-gray-600 dark:text-gray-300"}`}>{item.label}</span>}
                              </div>
                              <p className="mt-1 text-sm text-gray-800 dark:text-gray-200">{item.text}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Leadership & Team</p>
            <p className="text-base text-gray-700 dark:text-gray-200">We’re a lean, cross-functional team across AI, agronomy, and operations.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => {
              const titleParts = member.title?.split(" · ") || [];
              const leadPart = titleParts[0];
              const otherPart = titleParts.slice(1).join(" · ");
              const isLeadTitle = leadPart?.toLowerCase().includes("team lead");
              return (
                <div key={member.name} className="rounded-2xl border border-green-200 dark:border-green-800 bg-white/60 dark:bg-white/5 backdrop-blur p-4 shadow-sm flex items-start gap-3">
                  <Image src={member.avatar} alt={member.name} width={56} height={56} className="h-14 w-14 rounded-full object-contain" />
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{member.name}</p>
                    <p className="text-xs font-semibold text-green-700 dark:text-green-400">{member.role}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {leadPart && (
                        <>
                          <span className={isLeadTitle ? "text-amber-600 dark:text-amber-400 font-semibold" : "text-gray-600 dark:text-gray-300"}>{leadPart}</span>
                          {otherPart && " · "}
                        </>
                      )}
                      {otherPart}
                    </p>
                    <p className="text-xs text-gray-700 dark:text-gray-200 leading-relaxed">{member.about}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="px-6 py-12">
        <div className="max-w-6xl mx-auto space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">What we do</p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {["AI Diagnostics", "GO Fulfillment", "Advisory & Support", "Model Transparency", "Compliance (PHI/REI)", "Dealer Enablement"].map((item) => (
              <div key={item} className="relative overflow-hidden rounded-2xl border border-green-200 dark:border-green-800 bg-white/60 dark:bg-white/5 shadow-sm">
                <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
                <div className="relative p-4">
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">{item}</p>
                  <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                    {item === "AI Diagnostics" && "Ranked diagnosis with heatmaps so farmers see what our models focused on."}
                    {item === "GO Fulfillment" && "Nearest-dealer sourcing so prescribed products are actually available."}
                    {item === "Advisory & Support" && "Human follow-up for edge cases, clarity, and on-ground help."}
                    {item === "Model Transparency" && "Visual evidence plus clear confidence to build trust in recommendations."}
                    {item === "Compliance (PHI/REI)" && "Guidance aligned to pre-harvest and re-entry intervals and local rules."}
                    {item === "Dealer Enablement" && "Tools that route demand, improve stock readiness, and close the loop."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join us */}
      <section className="px-6 py-12">
        <div className="relative max-w-6xl mx-auto overflow-hidden rounded-2xl border border-green-300 dark:border-green-800 bg-white/60 dark:bg-white/5 backdrop-blur p-8 shadow-sm ring-2 ring-green-200/70 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
          <div className="relative grid gap-4 lg:grid-cols-[1.2fr_1fr] items-center">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Join us</p>
              <p className="text-base text-gray-800 dark:text-gray-100">Building with agronomists, ML engineers, and field ops leaders to grow reliable plant health tooling.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="mailto:info@cropwit.africa" className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-green-500 transition-colors">
                Reach out
              </Link>
              <Link href="/coming-soon" className="inline-flex items-center gap-2 rounded-full border border-green-600 px-5 py-2.5 text-sm font-semibold text-green-700 hover:bg-green-50 transition-colors">
                View roles
              </Link>
            </div>
          </div>
        </div>
      </section>

      
    </main>
  );
}
