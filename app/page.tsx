"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react"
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

type Portfolio = {
  id: string
  country: string
  countryCode: string
  isDoubleDelAllowed: boolean
  isVacant: boolean
  minExperience: number
}

type Committee = {
  id: string
  name: string
  emoji: string
  portfolios: Portfolio[]
}

const BLUE = "#124191"
const NAVY = "#001135"

const sponsors = [
  {
    name: "Venue Partner",
    logos: [
      {
        url: "https://www.asbm.ac.in/wp-content/uploads/2021/02/FINAL-LOGO-1.png",
        alt: "ASBMU",
        website: "https://www.asbm.ac.in",
      },
    ],
  },
  {
    name: "Coupon Partners",
    logos: [
      {
        url: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/320px-Starbucks_Corporation_Logo_2011.svg.png",
        alt: "Starbucks",
        website: "https://www.starbucks.in",
      },
      {
        url: "https://kimun497636615.wordpress.com/wp-content/uploads/2025/05/gali-no.-19-logo.png",
        alt: "Gali No. 19",
        website: "https://www.instagram.com/galino19_bbsr/",
      },
    ],
  },
]

const MEDIA = [
  {
    tag: "General Assembly",
    title: "Inside the General Assembly Hall",
    desc: "How 193 member states debate global policy, adopt resolutions and build consensus.",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg",
    href: "https://www.youtube.com/@unitednations",
    cta: "Watch on UN YouTube",
  },
  {
    tag: "Security Council",
    title: "Security Council briefings",
    desc: "Official deliberations, diplomatic statements and crisis response procedure.",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/ff/General_Assembly_of_the_United_Nations.jpg",
    href: "https://webtv.un.org/en/categories/security-council",
    cta: "Open UN Web TV",
  },
  {
    tag: "Headquarters",
    title: "The architecture of diplomacy",
    desc: "A look at the headquarters complex and how international cooperation is organised.",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3c/United_Nations_General_Assembly_Building.jpg",
    href: "https://www.youtube.com/@unitednations/streams",
    cta: "Explore broadcasts",
  },
]

function Btn({
  href,
  children,
  variant = "solid",
}: {
  href: string
  children: React.ReactNode
  variant?: "solid" | "outline" | "light"
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 h-12 text-sm font-semibold transition-colors border"
  const styles = {
    solid: "bg-[#124191] border-[#124191] text-white hover:bg-[#0c2d6b] hover:border-[#0c2d6b]",
    outline: "bg-transparent border-white text-white hover:bg-white hover:text-[#001135]",
    light: "bg-white border-white text-[#124191] hover:bg-slate-100",
  }
  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  )
}

export default function Home() {
  const [isMounted, setIsMounted] = useState(false)
  const [committees, setCommittees] = useState<Committee[]>([])
  const [loading, setLoading] = useState(true)
  const [underMaintenance, setUnderMaintenance] = useState(false)
  const [countdown, setCountdown] = useState(600)
  const [siteSettings, setSiteSettings] = useState<any>(null)

  useEffect(() => {
    setIsMounted(true)

    const fetchData = async () => {
      try {
        const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
        const db = getDatabase(app)

        const settingsSnap = await get(ref(db, "site_settings"))
        let maintenanceEnabled = false
        if (settingsSnap.exists()) {
          const data = settingsSnap.val()
          setSiteSettings(data)
          maintenanceEnabled = data.maintenanceEnabled || false
        }
        setUnderMaintenance(maintenanceEnabled)
        if (maintenanceEnabled) return

        const committeesSnap = await get(ref(db, "committees"))
        if (committeesSnap.exists()) {
          const data = committeesSnap.val()
          setCommittees(
            Object.keys(data).map((key) => ({
              id: key,
              name: data[key].name,
              emoji: data[key].emoji,
              portfolios: data[key].portfolios
                ? Object.keys(data[key].portfolios).map((pKey) => ({
                    id: pKey,
                    ...data[key].portfolios[pKey],
                  }))
                : [],
            })),
          )
        }
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (!underMaintenance) return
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
  }, [underMaintenance])

  if (!isMounted) return null

  if (underMaintenance) {
    return (
      <div className="min-h-screen bg-white text-[#001135] flex items-center justify-center p-6">
        <div className="max-w-md w-full border border-slate-300 p-10 space-y-4">
          <Loader2 className="w-6 h-6 animate-spin" style={{ color: BLUE }} />
          <h1 className="text-2xl font-bold tracking-tight">Scheduled maintenance</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            The Kalinga International MUN portal is undergoing a brief system upgrade. This page reloads
            automatically in <span className="font-mono font-bold">{countdown}s</span>.
          </p>
        </div>
      </div>
    )
  }

  const isRegistrationOpen = committees.some((c) => c.portfolios.some((p) => p.isVacant))
  const committeeCount = committees.length > 0 ? String(committees.length) : "7"

  const facts = [
    { label: "Format", value: siteSettings?.eventDuration || "2 Days" },
    { label: "Delegates", value: siteSettings?.attendanceTarget || "300+" },
    { label: "Committees", value: committeeCount },
    { label: "Venue", value: siteSettings?.eventVenue || "Bhubaneswar, India" },
  ]

  return (
    <div className="min-h-screen bg-white text-[#001135] overflow-x-hidden">
      <SiteHeader dark />

      {/* HERO */}
      <section className="relative bg-[#001135] text-white">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/d/d7/UN_General_Assembly_%28panoramic%29.jpg"
          alt="United Nations General Assembly Hall"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#001135]/75" />
        <div className="relative max-w-[1400px] mx-auto px-6 pt-36 pb-28 lg:pt-48 lg:pb-40">
          <p className="text-sm font-semibold tracking-wide text-white/80 mb-6">
            {loading
              ? "Checking registration status"
              : isRegistrationOpen
                ? "Delegate registration is open"
                : "Delegate registration is closed"}
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] max-w-4xl">
            Shaping global diplomacy and leadership.
          </h1>
          <p className="mt-8 text-lg text-white/85 max-w-2xl leading-relaxed">
            Kalinga International Model United Nations brings student delegates together to debate global
            mandates, draft resolutions and practise multilateral negotiation.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Btn href="/registration" variant="solid">
              Register now
              <ArrowRight className="h-4 w-4" />
            </Btn>
            <Btn href="/committees" variant="outline">
              Explore committees
            </Btn>
          </div>
        </div>
      </section>

      {/* KEY FACTS */}
      <section className="border-b border-slate-300">
        <div className="max-w-[1400px] mx-auto px-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`py-10 lg:py-14 ${i > 0 ? "lg:border-l lg:border-slate-300 lg:pl-8" : ""} ${
                  i % 2 === 1 ? "border-l border-slate-300 pl-6 lg:pl-8" : ""
                }`}
              >
                <dt className="text-sm text-slate-500">{f.label}</dt>
                <dd className="mt-2 text-3xl lg:text-4xl font-bold tracking-tight" style={{ color: BLUE }}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: BLUE }}>
              About the conference
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Built for rigorous debate and consensus.
            </h2>
            <p className="mt-8 text-lg text-slate-700 leading-relaxed">
              Delegates from across the region take part in a structured diplomatic simulation modelled on
              the United Nations Rules of Procedure.
            </p>
            <p className="mt-4 text-lg text-slate-700 leading-relaxed">
              Every council runs on the Oasis Conference Operating System, with live roll call, resolution
              tracking and transparent executive board evaluation.
            </p>
            <Link
              href="/committees"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold border-b-2 pb-1 hover:gap-3 transition-all"
              style={{ color: BLUE, borderColor: BLUE }}
            >
              View all committees
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] bg-slate-100">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg"
              alt="United Nations General Assembly interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* MEDIA */}
      <section className="py-24 lg:py-28 bg-[#F2F4F7]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold mb-4" style={{ color: BLUE }}>
                Prepare for committee
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                Watch diplomacy in action.
              </h2>
            </div>
            <a
              href="https://www.youtube.com/@unitednations"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold border-b-2 pb-1 self-start md:self-auto"
              style={{ color: BLUE, borderColor: BLUE }}
            >
              Official UN YouTube channel
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MEDIA.map((card) => (
              <a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-200">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{card.tag}</p>
                  <h3 className="mt-3 text-xl font-bold leading-snug group-hover:underline underline-offset-4">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{card.desc}</p>
                  <span
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"
                    style={{ color: BLUE }}
                  >
                    {card.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* COMMITTEES */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sm font-semibold mb-4" style={{ color: BLUE }}>
                Live allocation
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
                Conference committees
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn href="/committees">View all committees</Btn>
              <Link
                href="/matrix"
                className="inline-flex items-center justify-center px-7 h-12 text-sm font-semibold border border-[#124191] text-[#124191] hover:bg-[#124191] hover:text-white transition-colors"
              >
                Allocation matrix
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 py-12 border-t border-slate-300 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading committee records
            </div>
          ) : (
            <div className="border-t border-slate-900">
              {committees.slice(0, 6).map((committee) => {
                const total = committee.portfolios.length
                const vacant = committee.portfolios.filter((p) => p.isVacant).length
                const filled = total > 0 ? Math.round(((total - vacant) / total) * 100) : 0
                return (
                  <Link
                    key={committee.id}
                    href="/matrix"
                    className="group grid grid-cols-12 gap-4 items-center py-6 border-b border-slate-300 hover:bg-[#F2F4F7] transition-colors px-2"
                  >
                    <h3 className="col-span-12 md:col-span-5 text-lg font-bold group-hover:underline underline-offset-4">
                      {committee.name}
                    </h3>
                    <p className="col-span-6 md:col-span-3 text-sm text-slate-600">
                      {vacant} of {total} seats available
                    </p>
                    <div className="col-span-6 md:col-span-3 flex items-center gap-3">
                      <div className="flex-1 h-1 bg-slate-200">
                        <div className="h-full" style={{ width: `${filled}%`, backgroundColor: BLUE }} />
                      </div>
                      <span className="text-sm font-semibold w-12 text-right">{filled}%</span>
                    </div>
                    <ArrowRight
                      className="hidden md:block col-span-1 justify-self-end h-5 w-5"
                      style={{ color: BLUE }}
                    />
                  </Link>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* PARTNERS */}
      <section className="py-24 lg:py-28 border-t border-slate-300">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] mb-14">
            Our partners
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            {sponsors.map((group) => (
              <div key={group.name}>
                <p className="text-sm font-semibold text-slate-500 pb-4 border-b border-slate-900">
                  {group.name}
                </p>
                <div className="flex flex-wrap items-center gap-x-12 gap-y-8 pt-8">
                  {group.logos.map((logo) => (
                    <a
                      key={logo.alt}
                      href={logo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={logo.alt}
                      className="block opacity-80 hover:opacity-100 transition-opacity"
                    >
                      <Image
                        src={logo.url}
                        alt={logo.alt}
                        width={200}
                        height={80}
                        className="object-contain max-h-14 w-auto"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: BLUE }} className="text-white">
        <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              Partner with Kalinga International MUN.
            </h2>
            <p className="mt-4 text-white/85 leading-relaxed">
              Reach hundreds of students and educators through an official conference sponsorship.
            </p>
          </div>
          <Btn href="/sponsor-us" variant="light">
            Become a sponsor
            <ArrowRight className="h-4 w-4" />
          </Btn>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}