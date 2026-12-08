"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Committees", href: "/committees" },
  { label: "Matrix", href: "/matrix" },
  { label: "Resources", href: "/resources" },
  { label: "Sponsor", href: "/sponsor-us" },
  { label: "Oasis", href: "/oasis-platform" },
]

export function SiteHeader({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isTransparentDark = dark && !scrolled

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isTransparentDark
          ? "bg-[#001135]/85 backdrop-blur-md border-b border-white/15 text-white"
          : "bg-white/95 backdrop-blur-md border-b border-slate-300 text-[#001135]"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 bg-white p-1 flex items-center justify-center border border-slate-300">
            <Image
              src="https://kimun497636615.wordpress.com/wp-content/uploads/2025/03/kimun_logo_color.png"
              alt="KIMUN"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
          <div className="leading-none">
            <span
              className={`font-bold tracking-tight text-[15px] block ${
                isTransparentDark ? "text-white" : "text-[#001135]"
              }`}
            >
              KALINGA INTERNATIONAL MUN
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors relative py-1 ${
                  active
                    ? isTransparentDark
                      ? "text-white border-b-2 border-white"
                      : "text-[#124191] border-b-2 border-[#124191]"
                    : isTransparentDark
                      ? "text-white/80 hover:text-white"
                      : "text-slate-600 hover:text-[#001135]"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/delegate"
            className={`text-sm font-semibold px-4 h-10 inline-flex items-center transition-colors ${
              isTransparentDark
                ? "text-white/90 hover:bg-white/10"
                : "text-[#001135] hover:bg-[#F2F4F7]"
            }`}
          >
            Delegate Portal
          </Link>
          <Link
            href="/registration"
            className="inline-flex items-center gap-2 px-6 h-10 bg-[#124191] hover:bg-[#0c2d6b] text-white text-sm font-semibold transition-colors"
          >
            Register
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 transition-colors ${
            isTransparentDark ? "text-white hover:bg-white/10" : "text-[#001135] hover:bg-[#F2F4F7]"
          }`}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#001135] text-white border-t border-white/15">
          <div className="px-6 py-5 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm font-semibold text-white/90 hover:text-white border-b border-white/10"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-2.5">
              <Link
                href="/delegate"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2.5 border border-white/30 text-white text-sm font-semibold"
              >
                Delegate Portal
              </Link>
              <Link
                href="/registration"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center py-2.5 bg-[#124191] text-white text-sm font-semibold"
              >
                Register now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
