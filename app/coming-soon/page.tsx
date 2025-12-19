import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="min-h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex items-start justify-center px-6 py-16 pt-24 sm:pt-28">
      <div className="max-w-2xl w-full text-center space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-600">Upgrade in progress</p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-green-800 dark:text-green-200">Coming back soon!</h1>
        <p className="text-base text-gray-700 dark:text-gray-200">
          We&apos;re refreshing Success Stories, Blog &amp; News, Documentation, Help Center, and Privacy content. Check back shortly while we roll out the new experience.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-green-500 transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="mailto:info@cropwit.africa"
            className="inline-flex items-center gap-2 rounded-full border border-green-600 px-5 py-2 text-sm font-semibold text-green-700 hover:bg-green-50 transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
