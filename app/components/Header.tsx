"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Logo from "../../public/favicon.svg";
import Link from "next/link";

export default function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown and mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const insideMobileMenu = mobileMenuRef.current?.contains(target);

      if (dropdownRef.current && !dropdownRef.current.contains(target) && !insideMobileMenu) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !insideMobileMenu) {
        setIsMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close on Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header ref={mobileMenuRef} className="w-full">
      <div className="w-full px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between relative">
          
          {/* Left: Logo + Name */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="h-15 w-15">
              <Image src={Logo} alt="CropWIT Logo" className="object-contain"/>
            </div>
            <span className="text-3xl font-semibold">CropWIT</span>
          </Link>

          {/* Center: Navigation */}
          <nav className="hidden md:flex items-center gap-16">
            {/* Products dropdown */}
            <div className="relative mr-8" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-1 text-base font-semibold hover:text-green-600 transition-colors"
              >
                Products
                <span className="text-xs">{isDropdownOpen ? '▴' : '▾'}</span>
              </button>

              {isDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-52 rounded-md border border-gray-200 bg-[var(--background)] shadow-lg z-50">
                  <Link
                    href="/coming-soon"
                    className="block px-4 py-3 text-base hover:text-green-600 transition-colors first:rounded-t-md"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    CropWIT AI
                  </Link>

                  <Link
                    href="/coming-soon"
                    className="block px-4 py-3 text-base hover:text-green-600 transition-colors last:rounded-b-md"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    CropWIT GO
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/coming-soon"
              className="text-base font-semibold hover:text-green-600 transition-colors"
            >
              Blog & News
            </Link>

            <Link
              href="/coming-soon"
              className="text-base font-semibold hover:text-green-600 transition-colors"
            >
              Success Stories
            </Link>

            <Link
              href="/coming-soon"
              className="text-base font-semibold hover:text-green-600 transition-colors"
            >
              Documentation
            </Link>

            <Link
              href="/about"
              className="text-base font-semibold hover:text-green-600 transition-colors"
            >
              About Us
            </Link>

          </nav>

          {/* Right: User + Location + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              aria-label="User"
              className="text-gray-600 hover:text-green-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
              </svg>
            </button>
            <Image src="/globe.svg" alt="Globe logo" width={25} height={0}/>
            <span className="text-sm text-gray-600 hidden sm:inline">Uganda</span>

            {/* Mobile menu toggle */}
            <button
              aria-label="Toggle navigation"
              className="md:hidden text-gray-700 hover:text-green-600 transition-colors"
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
                setIsDropdownOpen(false);
              }}
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-7 h-7">
                  <circle cx="6" cy="6" r="1.5" />
                  <circle cx="12" cy="6" r="1.5" />
                  <circle cx="18" cy="6" r="1.5" />
                  <circle cx="6" cy="12" r="1.5" />
                  <circle cx="12" cy="12" r="1.5" />
                  <circle cx="18" cy="12" r="1.5" />
                  <circle cx="6" cy="18" r="1.5" />
                  <circle cx="12" cy="18" r="1.5" />
                  <circle cx="18" cy="18" r="1.5" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute right-0 top-16 w-1/2 min-w-[240px] bg-[var(--background)] shadow-lg z-50">
          <div className="flex flex-col p-5 space-y-4 text-base">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-between font-semibold hover:text-green-600 transition-colors"
            >
              Products
              <span className="text-sm">{isDropdownOpen ? '▴' : '▾'}</span>
            </button>
            {isDropdownOpen && (
              <div className="pl-4 space-y-3">
                <Link
                  href="/coming-soon"
                  className="block hover:text-green-600 transition-colors"
                  onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}
                >
                  CropWIT AI
                </Link>
                <Link
                  href="/coming-soon"
                  className="block hover:text-green-600 transition-colors"
                  onClick={() => { setIsDropdownOpen(false); setIsMobileMenuOpen(false); }}
                >
                  CropWIT GO
                </Link>
              </div>
            )}

            <Link
              href="/coming-soon"
              className="font-semibold hover:text-green-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog & News
            </Link>

            <Link
              href="/coming-soon"
              className="font-semibold hover:text-green-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Success Stories
            </Link>

            <Link
              href="/coming-soon"
              className="font-semibold hover:text-green-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Documentation
            </Link>

            <Link
              href="/about"
              className="font-semibold hover:text-green-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
