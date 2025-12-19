import Link from "next/link";
import Image from "next/image";
import Logo from "../../public/favicon.svg";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[var(--background)] text-[var(--foreground)] mt-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-50/60 via-white/30 to-emerald-50/60 dark:from-green-950/40 dark:via-black/40 dark:to-emerald-900/40" aria-hidden="true" />
      <div className="w-full px-4 sm:px-6 py-10 relative">
        <div className="w-full max-w-6xl mx-auto flex flex-row flex-nowrap items-start gap-16 border-t border-gray-200 pt-1 pb-8">
          <div className="flex flex-col items-start gap-3 shrink-0">
            <Image src={Logo} alt="CropWIT Logo" width={100} height={32} className="object-contain" />
            <h3 className="text-2xl font-semibold leading-none">CropWIT</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm font-semibold w-full">
            <div className="space-y-3">
              <h4 className="text-base font-semibold" style={{ color: "#16a34a" }}>Company</h4>
              <div className="flex flex-col gap-2">
                <Link href="#" className="hover:text-green-600 transition-colors">Success Stories</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">Blog & News</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">About Us</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">Documentation</Link>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-base font-semibold" style={{ color: "#16a34a" }}>Support</h4>
              <div className="flex flex-col gap-2">
                <Link href="#" className="hover:text-green-600 transition-colors">Help Center</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">Contact: +256 772632710</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">Email: info@cropwit.com</Link>
                <Link href="#" className="hover:text-green-600 transition-colors">Privacy</Link>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-base font-semibold" style={{ color: "#16a34a" }}>Follow Us</h4>
              <div className="flex flex-col gap-3 text-sm">
                <Link href="#" className="flex items-center gap-2 hover:text-green-600 transition-colors" aria-label="Follow on X">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M18.244 3.515h3.058l-6.69 7.654 7.884 9.316H16.64l-4.908-6.017-5.61 6.017H3.06l7.16-7.69-7.52-9.28H7.51l4.41 5.575 5.323-5.575Zm-1.07 16.55h1.696L7.92 4.49H6.09l11.083 15.576Z" />
                  </svg>
                  X (Twitter)
                </Link>
                <Link href="#" className="flex items-center gap-2 hover:text-green-600 transition-colors" aria-label="Follow on LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.49 6 1.1 6 0 4.88 0 3.5 0 2.12 1.1 1 2.49 1 3.86 1 4.98 2.12 4.98 3.5ZM.3 23.5h4.38V7.95H.3V23.5Zm7.2-15.55h4.2v2.13h.06c.59-1.12 2.03-2.3 4.18-2.3 4.47 0 5.3 2.94 5.3 6.76v9.96h-4.38v-8.83c0-2.1-.04-4.8-2.92-4.8-2.92 0-3.37 2.28-3.37 4.64v9h-4.38V7.95Z" />
                  </svg>
                  LinkedIn
                </Link>
                <Link href="#" className="flex items-center gap-2 hover:text-green-600 transition-colors" aria-label="Follow on Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm12.25 1.5a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
                  </svg>
                  Instagram
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full max-w-6xl mx-auto mt-10 flex items-center justify-between gap-4 text-sm">
          <span className="whitespace-nowrap" style={{ color: "#4b5563" }}>© {new Date().getFullYear()} CropWIT. All rights reserved.</span>
          <span className="flex gap-4 font-semibold whitespace-nowrap" style={{ color: "#4b5563" }}>
            <Link href="#" className="hover:text-green-600 transition-colors">Terms</Link>
            <Link href="#" className="hover:text-green-600 transition-colors">Privacy</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
