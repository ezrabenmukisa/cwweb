import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] font-sans">
      <section className="relative w-full min-h-[70vh] flex items-start justify-center overflow-hidden pt-16 pb-8">
        <Image
          src="/trust-bg-3.jpg"
          alt="Lush crop field"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl px-6 text-center space-y-4">
          <Image
            src="/favicon.svg"
            alt="CropWIT logo"
            width={260}
            height={194}
            className="mx-auto h-40 w-auto drop-shadow"
            priority
          />
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-white">
            Diagnose crop pests & diseases faster with instant prescriptions.
          </h1>
          <p className="text-lg sm:text-xl text-green-100">
            Buy prescribed agro-chemicals on the GO <br />
                from your nearest dealer
          </p>
        </div>
      </section>
      <section className="relative isolate w-full bg-[var(--background)] text-[var(--foreground)] py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50/60 via-white/30 to-emerald-50/60 dark:from-green-950/40 dark:via-black/40 dark:to-emerald-900/40" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto space-y-12">
          <div className="space-y-2 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Our Products</p>
            <h2 className="text-3xl sm:text-4xl font-semibold">Everything you need to protect your crops</h2>
            <p className="text-base text-gray-600 dark:text-gray-300">Enabling farmers mitigate early pest and disease threats & access agro-inputs.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl border border-transparent bg-green-50/80 dark:bg-green-950/20 backdrop-blur p-6">
              <div className="absolute inset-0 bg-[url('/ai.png')] bg-cover bg-center opacity-100" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-br from-black/55 to-black/25 dark:from-black/65 dark:to-black/40" aria-hidden="true" />
              <div className="relative">
                <h3 className="text-xl font-semibold text-green-200">CropWIT AI</h3>
                <p className="mt-2 text-sm text-amber-100">Upload leaf and field photos to get rapid diagnoses with treatment guidance.</p>
                <a href="#cropwit-ai" className="mt-4 inline-flex items-center gap-2 text-green-200 font-semibold hover:text-green-100 transition-colors">Learn more<span aria-hidden="true">→</span></a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-transparent bg-green-50/80 dark:bg-green-950/20 backdrop-blur p-6">
              <div className="absolute inset-0 bg-[url('/pharma.png')] bg-cover bg-center opacity-100" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-br from-black/55 to-black/25 dark:from-black/65 dark:to-black/40" aria-hidden="true" />
              <div className="relative">
                <h3 className="text-xl font-semibold text-green-200">CropWIT GO</h3>
                <p className="mt-2 text-sm text-amber-100">Purchase prescriptions from your nearest dealer on GO, agro-pharmacy.</p>
                <a href="#cropwit-go" className="mt-4 inline-flex items-center gap-2 text-green-200 font-semibold hover:text-green-100 transition-colors">Learn more<span aria-hidden="true">→</span></a>
              </div>
            </div>
          </div>

          <div id="cropwit-ai" className="space-y-8 pt-4">
          <div className="space-y-2 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">CropWIT AI</p>
            <h2 className="text-3xl sm:text-4xl font-semibold">From foliar photo to prescription</h2>
            <p className="text-base text-gray-600 dark:text-gray-300">Clear, guided workflow with the right advice at every stage.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">📸</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 1</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Farmer snaps a clear photo of the affected leaf or crop area.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">☁️</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 2</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Upload to CropWIT AI to receive ranked diagnoses with heatmaps highlighting infection zones.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">🌱</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 3</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Get cultural mitigation first—field hygiene, pruning, spacing, and irrigation tweaks to slow spread.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">💊</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 4</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Obtain agrochemical prescriptions with application rates, PHI/REI compliance, and timing guidance.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">💬</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 5</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Chat follow-ups capture farmer feedback, clarity and arrange physical assistance where possible.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-green-50/80 dark:bg-green-950/20 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">🎥</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Demo</p>
                </div>
                <a
                  href="https://youtube.com/shorts/fnPi7wG2Z4g?feature=share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold hover:text-green-600 transition-colors"
                >
                  Watch video<span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
          </div>

          <div id="cropwit-go" className="space-y-8 pt-8">
            <div className="space-y-2 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">CropWIT GO</p>
              <h2 className="text-3xl sm:text-4xl font-semibold">From prescription to delivery</h2>
              <p className="text-base text-gray-600 dark:text-gray-300">Seamless buying flow from the AI recommendation to your doorstep.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">🖱️</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 1</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Farmer taps “Buy” in the chosen prescription inside CropWIT AI.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">🌐</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 2</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Redirected to CropWIT GO with the prescription query prefilled.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">📍</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 3</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">GO queries the closest registered dealer and lists the prescribed agro-chemical.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">🛒</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 4</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Farmer adds the product to cart and checks out securely.</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-green-300 dark:border-green-700 bg-white/60 dark:bg-white/5 backdrop-blur p-5 shadow-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/30 to-emerald-50/50 dark:from-green-950/50 dark:via-black/30 dark:to-emerald-900/40" aria-hidden="true" />
              <div className="relative flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700 text-lg">📦</span>
                  <p className="text-sm font-semibold text-green-700 dark:text-green-400">Step 5</p>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-200">Dealer fulfills and delivers the prescription to the farmer.</p>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full overflow-hidden py-16 px-6 text-white">
        <Image
          src="/trust-bg-5.jpg"
          alt="Rows of leafy vegetable crops"
          fill
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-0 bg-black/35" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto space-y-10 md:space-y-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur px-4 py-5">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-100">Registered Farmers</p>
              <p className="mt-2 text-2xl font-semibold text-amber-100">....</p>
              <p className="text-xs text-emerald-50/90">Using CropWIT for faster advice and fulfillment.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur px-4 py-5">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-100">Diagnoses Served</p>
              <p className="mt-2 text-2xl font-semibold text-amber-100">....</p>
              <p className="text-xs text-emerald-50/90">Across crops and regions with visual evidence.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 backdrop-blur px-4 py-5">
              <p className="text-xs uppercase tracking-[0.2em] text-emerald-100">Dealer Network</p>
              <p className="mt-2 text-2xl font-semibold text-amber-100">....</p>
              <p className="text-xs text-emerald-50/90">Registered agro-dealers ready to fulfill.</p>
            </div>
          </div>

          <div className="grid gap-12 md:grid-cols-2 items-start">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-200">Why Trust Us?</p>
            <ul className="space-y-3 text-sm text-amber-100 list-disc list-inside">
              <li>Agro-backed diagnoses with visual heatmaps for transparency.</li>
              <li>Prescriptions comply with PHI/REI, country and local best practices.</li>
              <li>Nearest-dealer fulfillment so you know where to buy.</li>
              <li>Human follow-up for edge cases and on-ground assistance.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-200">Impact Metrics</p>
            <ul className="space-y-3 text-sm text-amber-100 list-disc list-inside">
              <li>Farmers reaction time increased by 85% with instant diagnoses, treatments, and where to buy.</li>
              <li>Crop losses from pests and diseases dropped by 90%, boosting yield per hectare.</li>
              <li>Farmer revenue increased by over $100+ per hectare.</li>
            </ul>
          </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[var(--background)] text-[var(--foreground)] py-16 px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="space-y-2 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Our Partners</p>
            <h2 className="text-3xl sm:text-4xl font-semibold">Working together to lift yields</h2>
          </div>

          <div className="grid gap-y-1 gap-x-5 sm:grid-cols-2 md:grid-cols-3 items-center">
            <div className="flex items-center gap-3">
              <Image src="/ezyagric.png" alt="EzyAgric" width={128} height={128} className="h-32 w-32 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">EzyAgric</span>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/MAAIF.png" alt="MAAIF" width={128} height={128} className="h-32 w-32 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">Ministry of Agriculture & Industry Fisheries</span>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/CAES.png" alt="Makerere CAES" width={160} height={160} className="h-20 w-40 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">College of Agricultural and Environmental Sciences</span>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/NAADS.png" alt="NAADS" width={160} height={160} className="h-40 w-40 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">National Agricultural Advisory Services</span>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/Unipod.svg" alt="MAK UNIPOD" width={128} height={128} className="h-32 w-32 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">MAK UNIPOD</span>
            </div>

            <div className="flex items-center gap-3">
              <Image src="/MIIC.png" alt="Makerere Innovation & Incubation Center" width={128} height={128} className="h-32 w-32 object-contain" />
              <span className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-snug">Makerere Innovation & Incubation Center</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
