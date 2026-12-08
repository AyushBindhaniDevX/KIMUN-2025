"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Award, Calendar, Globe, MapPin, Users } from "lucide-react"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"])

  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.1 })

  if (!isMounted) return null

  return (
    <div className="min-h-screen bg-white text-[#001135] antialiased selection:bg-[#005AFF] selection:text-white">
      <SiteHeader dark />

      {/* Nokia-Style Dark Parallax Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[55vh] flex items-center bg-[#001135] text-white overflow-hidden pt-24 pb-16"
      >
        <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 scale-110">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/3/3c/United_Nations_General_Assembly_Building.jpg"
            alt="United Nations Headquarters"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001135] via-[#001135]/85 to-[#001135]/60" />
        </motion.div>

        <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold text-blue-400 uppercase tracking-[0.18em] block"
          >
            Institutional Framework
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-3xl"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            About Kalinga International MUN
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed"
          >
            Discover the values, diplomatic mandate, and institutional architecture driving our premier Model United Nations assembly.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section ref={ref1} className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={inView1 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="text-xs font-bold text-[#005AFF] uppercase tracking-[0.18em] block">
                Our Mandate
              </span>
              <h2
                className="text-3xl font-bold text-[#001135] tracking-tight"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Built for analytical rigor and multilateral consensus.
              </h2>
              <div className="text-slate-600 space-y-4 text-base leading-relaxed">
                <p>
                  Kalinga International MUN was established with a singular objective: to build a high-caliber professional platform where students can participate in constructive negotiation, refine analytical research, and address vital international matters.
                </p>
                <p>
                  We aim to mirror standard United Nations workflows faithfully. Through realistic simulations, delegates analyze foreign policies, defend global positions, and collaboratively draft workable multilateral resolutions.
                </p>
                <p>
                  Each session expands responsibly, serving as a benchmark conference in the region and attracting ambitious students across academic tracks to cultivate actionable diplomacy.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView1 ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg"
                  alt="UN General Assembly Hall"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center space-y-2 mb-16">
            <span className="text-xs font-bold text-[#005AFF] uppercase tracking-[0.18em]">Core Pillars</span>
            <h2
              className="text-3xl font-bold text-[#001135] tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Conference Standards
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-[#005AFF]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#005AFF]">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#001135]">Delegate Development</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured public speaking, lobbying, and consensus-building exercises designed to build persuasive communication and institutional diplomacy.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-[#005AFF]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#005AFF]">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#001135]">Global Agendas</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Carefully researched committee mandates covering international security, human rights, economic policy, and sustainable development.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:border-[#005AFF]/40 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#005AFF]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#001135]">Fair Evaluation</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Transparent scoring parameters led by experienced Executive Board moderators with verified digital marksheets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
