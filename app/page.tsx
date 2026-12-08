"use client"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  ChevronRight,
  Globe,
  MapPin,
  Users,
  Loader2,
  Play,
  ArrowUpRight,
  ShieldCheck,
  Award,
  Video,
  Sparkles,
} from "lucide-react"
import ParallaxText from "@/components/parallax-text"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { initializeApp, getApps } from "firebase/app"
import { getDatabase, ref, get } from "firebase/database"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

type Committee = {
  id: string
  name: string
  emoji: string
  portfolios: Portfolio[]
}

type Portfolio = {
  id: string
  country: string
  countryCode: string
  isDoubleDelAllowed: boolean
  isVacant: boolean
  minExperience: number
}

const sponsors = [
  {
    name: "Venue Partner",
    tier: "gold",
    logos: [
      {
        url: "https://www.asbm.ac.in/wp-content/uploads/2021/02/FINAL-LOGO-1.png",
        alt: "ASBMU",
        website: "https://www.asbm.ac.in",
      },
    ],
  },
  {
    name: "Coupon Partner",
    tier: "silver",
    logos: [
      {
        url: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/320px-Starbucks_Corporation_Logo_2011.svg.png",
        alt: "STBK",
        website: "https://www.starbucks.in",
      },
      {
        url: "https://kimun497636615.wordpress.com/wp-content/uploads/2025/05/gali-no.-19-logo.png",
        alt: "G19",
        website: "https://www.instagram.com/galino19_bbsr/",
      },
    ],
  },
]

const UN_MEDIA_CARDS = [
  {
    tag: "UN General Assembly",
    title: "Inside the General Assembly Hall",
    desc: "Explore how 193 member states debate global policy, adopt resolutions, and build multilateral consensus.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg",
    href: "https://www.youtube.com/@unitednations",
    cta: "Watch on UN YouTube",
  },
  {
    tag: "UN Web TV",
    title: "Security Council & Live Briefings",
    desc: "Follow official Security Council deliberations, diplomatic statements, and crisis response protocols.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/ff/General_Assembly_of_the_United_Nations.jpg",
    href: "https://webtv.un.org/en/categories/security-council",
    cta: "Open UN Web TV",
  },
  {
    tag: "UN Headquarters",
    title: "The Architecture of Diplomacy",
    desc: "Tour the United Nations Headquarters complex and see how international cooperation shapes modern governance.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/United_Nations_General_Assembly_Building.jpg",
    href: "https://www.youtube.com/@unitednations/streams",
    cta: "Explore Broadcasts",
  },
]

export default function Home() {
  const heroRef = useRef<HTMLElement>(null)
  const splitRef = useRef<HTMLElement>(null)

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "28%"])
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "18%"])
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0])

  const { scrollYProgress: splitScroll } = useScroll({
    target: splitRef,
    offset: ["start end", "end start"],
  })
  const parallaxImgY = useTransform(splitScroll, [0, 1], [-30, 30])

  const [isMounted, setIsMounted] = useState(false)
  const [committees, setCommittees] = useState<Committee[]>([])
  const [loading, setLoading] = useState(true)
  const [underMaintenance, setUnderMaintenance] = useState(false)
  const [countdown, setCountdown] = useState(600)
  const [siteSettings, setSiteSettings] = useState<any>(null)

  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    setIsMounted(true)

    const fetchData = async () => {
      try {
        const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
        const db = getDatabase(app)

        const siteSettingsRef = ref(db, "site_settings")
        const siteSettingsSnapshot = await get(siteSettingsRef)

        let maintenanceEnabled = false
        if (siteSettingsSnapshot.exists()) {
          const settingsData = siteSettingsSnapshot.val()
          setSiteSettings(settingsData)
          maintenanceEnabled = settingsData.maintenanceEnabled || false
        }

        setUnderMaintenance(maintenanceEnabled)

        if (maintenanceEnabled) {
          const timer = setInterval(() => {
            setCountdown((prev) => {
              if (prev <= 1) {
                clearInterval(timer)
                window.location.reload()
                return 0
              }
              return prev - 1
            })
          }, 1000)

          return () => clearInterval(timer)
        }

        const committeesRef = ref(db, "committees")
        const committeesSnapshot = await get(committeesRef)

        if (committeesSnapshot.exists()) {
          const committeesData = committeesSnapshot.val()
          const committeesArray = Object.keys(committeesData).map((key) => ({
            id: key,
            name: committeesData[key].name,
            emoji: committeesData[key].emoji,
            portfolios: committeesData[key].portfolios
              ? Object.keys(committeesData[key].portfolios).map((pKey) => ({
                  id: pKey,
                  ...committeesData[key].portfolios[pKey],
                }))
              : [],
          }))
          setCommittees(committeesArray)
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (!isMounted) return null

  if (underMaintenance) {
    return (
      <div className="min-h-screen bg-[#001135] text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full bg-white/5 border border-white/15 rounded-2xl p-8 backdrop-blur-md space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#005AFF]/20 border border-[#005AFF]/40 flex items-center justify-center mx-auto">
            <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
          </div>
          <h1
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Scheduled Maintenance
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            The Kalinga International MUN portal is undergoing a brief system upgrade. Automatic reload in{" "}
            <span className="font-mono font-bold text-blue-400">{countdown}s</span>.
          </p>
        </div>
      </div>
    )
  }

  const isRegistrationOpen = committees.some((c) => c.portfolios.some((p) => p.isVacant))

  return (
    <div className="min-h-screen bg-white text-[#001135] selection:bg-[#005AFF] selection:text-white overflow-x-hidden">
      <SiteHeader dark />

      {/* ── 1. NOKIA-STYLE FULL-BLEED PARALLAX HERO ── */}
      <section
        ref={heroRef}
        className="relative min-h-[95vh] flex items-center bg-[#001135] text-white overflow-hidden pt-20 pb-16"
      >
        {/* Parallax UN General Assembly Background */}
        <motion.div style={{ y: heroBgY }} className="absolute inset-0 z-0 scale-110">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/d/d7/UN_General_Assembly_%28panoramic%29.jpg"
            alt="United Nations General Assembly Hall"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001135] via-[#001135]/85 to-[#001135]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001135] via-transparent to-[#001135]/50" />
        </motion.div>

        <motion.div
          style={{ y: heroContentY, opacity: heroOpacity }}
          className="relative z-10 max-w-[1400px] mx-auto px-6 w-full grid lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-8 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs font-semibold tracking-wider uppercase text-blue-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {loading
                ? "Checking Assembly Status..."
                : isRegistrationOpen
                  ? "Delegate Registration Open"
                  : "Delegate Registration Closed"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight leading-[1.05] text-white"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Shaping Global <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                Diplomacy &amp; Leadership.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              Kalinga International Model United Nations convenes ambitious student delegates to debate pressing global mandates, draft actionable resolutions, and master multilateral negotiation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link href="/registration">
                <Button className="rounded-full bg-[#005AFF] hover:bg-[#0046CC] text-white font-semibold px-8 py-6 text-sm shadow-lg shadow-[#005AFF]/25 transition-all inline-flex items-center gap-2">
                  Open Registration Portal
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/committees">
                <Button
                  variant="outline"
                  className="rounded-full border-white/25 bg-white/5 hover:bg-white/15 text-white font-semibold px-8 py-6 text-sm backdrop-blur-sm transition-all"
                >
                  Explore Committees
                </Button>
              </Link>
            </motion.div>
          </div>

          {/* Right Floating Institutional Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xl p-5 space-y-5 shadow-2xl">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#001135]">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/2/23/The_General_Assembly%2C_United_Nations_%28926057573%29.jpg"
                  alt="United Nations Chamber"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001135]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-widest text-blue-300">
                  UN Procedure Simulation
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-blue-300 font-semibold">Councils</p>
                  <p className="text-xl font-bold text-white mt-0.5">7 Active</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[10px] uppercase tracking-wider text-blue-300 font-semibold">Delegates</p>
                  <p className="text-xl font-bold text-white mt-0.5">{siteSettings?.attendanceTarget || "300+"}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── 2. PARALLAX VELOCITY TICKER ── */}
      <section className="py-5 bg-[#005AFF] text-white overflow-hidden text-xs tracking-[0.2em] font-bold">
        <ParallaxText baseVelocity={-1.8}>
          DIPLOMACY • MULTILATERALISM • SECURITY COUNCIL • HUMAN RIGHTS • GLOBAL LEADERSHIP
        </ParallaxText>
      </section>

      {/* ── 3. NOKIA-STYLE SPLIT EDITORIAL OVERVIEW (LIGHT) ── */}
      <section ref={splitRef} className="py-24 bg-white border-b border-slate-200">
        <div ref={ref1} className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView1 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="text-xs font-bold text-[#005AFF] uppercase tracking-[0.18em] block">
                Institutional Mandate
              </span>
              <h2
                className="text-3xl sm:text-5xl font-bold text-[#001135] tracking-tight leading-[1.1]"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Engineered for rigorous debate and consensus.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Kalinga International MUN brings together delegates from across the region for a structured diplomatic simulation modeled on authentic United Nations Rules of Procedure.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Supported by our real-time Oasis Conference Operating System, every council operates with live roll call, resolution tracking, and transparent executive board evaluation.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Calendar className="text-[#005AFF] h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Format</h4>
                    <p className="text-sm font-semibold text-[#001135] mt-0.5">
                      {siteSettings?.eventDuration || "2-Day Assembly"}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Users className="text-[#005AFF] h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Delegation</h4>
                    <p className="text-sm font-semibold text-[#001135] mt-0.5">
                      {siteSettings?.attendanceTarget || "300+ Delegates"}
                    </p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Globe className="text-[#005AFF] h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Committees</h4>
                    <p className="text-sm font-semibold text-[#001135] mt-0.5">7 Specialized Councils</p>
                  </div>
                </div>
                <a
                  href="https://maps.app.goo.gl/2rP1Kp8fFzY8rABy6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#005AFF] flex items-start gap-3 transition-colors group"
                >
                  <MapPin className="text-[#005AFF] h-5 w-5 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Venue</h4>
                    <p className="text-sm font-semibold text-[#001135] group-hover:text-[#005AFF] mt-0.5 transition-colors">
                      {siteSettings?.eventVenue || "ASBMU, India"}
                    </p>
                  </div>
                </a>
              </div>
            </motion.div>

            {/* Parallax UN Photography Stack */}
            <div className="lg:col-span-6 relative">
              <motion.div style={{ y: parallaxImgY }} className="relative space-y-4">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
                  <Image
                    src="https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg"
                    alt="United Nations General Assembly Interior"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                    <Image
                      src="https://upload.wikimedia.org/wikipedia/commons/3/3c/United_Nations_General_Assembly_Building.jpg"
                      alt="United Nations Headquarters Building"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-xl bg-[#001135] text-white p-5 flex flex-col justify-between">
                    <ShieldCheck className="w-6 h-6 text-blue-400" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-blue-300 font-semibold">Platform</p>
                      <p className="text-base font-bold mt-1">Oasis Digital Secretariat</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. UNITED NATIONS VIDEO & MEDIA SPOTLIGHT (DARK NOKIA BAND) ── */}
      <section className="py-24 bg-[#001135] text-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 uppercase tracking-[0.18em]">
                <Video className="w-4 h-4" />
                United Nations Briefings
              </span>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-white"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Watch diplomacy in action.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Prepare for committee with official United Nations YouTube broadcasts, Security Council archives, and Headquarters tours.
              </p>
            </div>
            <a
              href="https://www.youtube.com/@unitednations"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#001135] hover:bg-blue-50 text-sm font-semibold transition-colors shrink-0"
            >
              Official UN YouTube Channel
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UN_MEDIA_CARDS.map((card, idx) => (
              <motion.a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-blue-400/50 transition-all flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-[#001135]/35 group-hover:bg-[#001135]/15 transition-colors flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#005AFF] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-blue-400">
                      {card.tag}
                    </span>
                    <h3
                      className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors"
                      style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                    >
                      {card.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300 group-hover:text-white">
                    {card.cta}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. COMMITTEES MATRIX PREVIEW ── */}
      <section ref={ref2} className="py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#005AFF] uppercase tracking-[0.18em]">
                Live Allocation Feed
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#001135] tracking-tight"
                style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
              >
                Conference Committees
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/committees">
                <Button className="rounded-full bg-[#005AFF] hover:bg-[#0046CC] text-white font-semibold px-6 text-sm">
                  View All Committees
                </Button>
              </Link>
              <Link href="/matrix">
                <Button variant="outline" className="rounded-full border-slate-300 text-[#001135] bg-white hover:bg-slate-100 font-semibold px-6 text-sm">
                  Allocation Matrix
                </Button>
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <Loader2 className="h-8 w-8 text-[#005AFF] animate-spin" />
              <p className="text-xs font-medium text-slate-500">Syncing live committee records...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {committees.slice(0, 6).map((committee, idx) => {
                const vacantPortfolios = committee.portfolios.filter((p) => p.isVacant).length
                const totalPortfolios = committee.portfolios.length
                const fillPercentage =
                  totalPortfolios > 0 ? Math.round(((totalPortfolios - vacantPortfolios) / totalPortfolios) * 100) : 0

                return (
                  <motion.div
                    key={committee.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView2 ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-[#005AFF]/40 transition-all flex flex-col justify-between"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <h3
                          className="text-lg font-bold text-[#001135] leading-snug"
                          style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                        >
                          {committee.name}
                        </h3>
                        <span className="text-[11px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-[#005AFF] shrink-0">
                          {fillPercentage}% Full
                        </span>
                      </div>
                      <p className="text-sm text-slate-500">
                        {vacantPortfolios} of {totalPortfolios} portfolio slots available.
                      </p>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#005AFF] rounded-full" style={{ width: `${fillPercentage}%` }} />
                      </div>
                    </div>
                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href="/matrix"
                        className="text-[#005AFF] hover:text-[#0046CC] text-xs font-bold inline-flex items-center gap-1 group"
                      >
                        View Allocation Matrix
                        <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── 6. CORPORATE PARTNERS ── */}
      <section ref={ref3} className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center space-y-2 mb-14">
            <span className="text-xs font-bold text-[#005AFF] uppercase tracking-[0.18em]">
              Strategic Collaborations
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#001135] tracking-tight"
              style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
            >
              Our Conference Partners
            </h2>
          </div>

          <div className="space-y-12 max-w-4xl mx-auto">
            {sponsors.map((sponsor) => (
              <div key={sponsor.name} className="space-y-5">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.16em] text-center">
                  {sponsor.name}
                </h3>
                <div className="flex flex-wrap justify-center items-center gap-6">
                  {sponsor.logos.map((logo) => (
                    <a
                      key={logo.alt}
                      href={logo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-[#005AFF]/40 transition-all"
                    >
                      <Image
                        src={logo.url}
                        alt={logo.alt}
                        width={sponsor.tier === "gold" ? 220 : 180}
                        height={90}
                        className="object-contain max-h-14 mx-auto"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/sponsor-us"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#005AFF] hover:bg-[#0046CC] text-white font-semibold text-sm transition-colors shadow-md"
            >
              <Award className="w-4 h-4" />
              Become an Official Sponsor
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
