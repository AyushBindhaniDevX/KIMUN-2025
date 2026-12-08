"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Menu, X } from "lucide-react"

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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isTransparentDark
          ? "bg-[#001135]/70 backdrop-blur-md border-b border-white/10 text-white"
          : "bg-white/95 backdrop-blur-md border-b border-slate-200/80 text-[#001135] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shadow-sm border border-slate-200/60">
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
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              KALINGA INTERNATIONAL MUN
            </span>
            <span
              className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${
                isTransparentDark ? "text-blue-300" : "text-[#005AFF]"
              }`}
            >
              Global Diplomatic Assembly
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
                className={`text-[13px] font-semibold tracking-wide transition-colors relative py-1 ${
                  active
                    ? isTransparentDark
                      ? "text-white"
                      : "text-[#005AFF]"
                    : isTransparentDark
                      ? "text-white/80 hover:text-white"
                      : "text-slate-600 hover:text-[#001135]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nokia-nav-underline"
                    className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                      isTransparentDark ? "bg-blue-400" : "bg-[#005AFF]"
                    }`}
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/delegate"
            className={`text-[13px] font-semibold px-4 py-2 rounded-full transition-colors ${
              isTransparentDark
                ? "text-white/90 hover:bg-white/10"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            Delegate Portal
          </Link>
          <Link
            href="/registration"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#005AFF] hover:bg-[#0046CC] text-white text-[13px] font-semibold transition-all shadow-sm"
          >
            Register
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            isTransparentDark ? "text-white hover:bg-white/10" : "text-[#001135] hover:bg-slate-100"
          }`}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#001135] text-white border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-[15px] font-semibold text-white/90 hover:text-blue-400 border-b border-white/10"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2.5">
                <Link
                  href="/delegate"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-2.5 rounded-full border border-white/25 text-white text-sm font-semibold"
                >
                  Delegate Portal
                </Link>
                <Link
                  href="/registration"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-2.5 rounded-full bg-[#005AFF] text-white text-sm font-semibold"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
