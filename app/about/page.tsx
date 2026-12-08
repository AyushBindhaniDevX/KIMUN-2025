"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"

const BLUE = "#124191"

const PILLARS = [
  {
    num: "01",
    title: "Delegate development",
    desc: "Structured public speaking, lobbying, and consensus-building exercises designed to build persuasive communication and institutional diplomacy.",
  },
  {
    num: "02",
    title: "Global agendas",
    desc: "Carefully researched committee mandates covering international security, human rights, economic policy, and sustainable development.",
  },
  {
    num: "03",
    title: "Fair evaluation",
    desc: "Transparent scoring parameters led by experienced Executive Board moderators with verified digital marksheets on Oasis.",
  },
]

export default function AboutPage() {
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <div className="min-h-screen bg-white text-[#001135] overflow-x-hidden">
      <SiteHeader dark />

      {/* HERO */}
      <section className="relative bg-[#001135] text-white">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/3/3c/United_Nations_General_Assembly_Building.jpg"
          alt="United Nations Headquarters"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#001135]/75" />
        <div className="relative max-w-[1400px] mx-auto px-6 pt-36 pb-24 lg:pt-44 lg:pb-32">
          <p className="text-sm font-semibold tracking-wide text-white/80 mb-4">
            Institutional framework
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04] max-w-3xl">
            About Kalinga International MUN.
          </h1>
          <p className="mt-6 text-lg text-white/85 max-w-2xl leading-relaxed">
            Discover the values, diplomatic mandate, and institutional architecture driving our premier Model United Nations assembly.
          </p>
        </div>
      </section>

      {/* MANDATE */}
      <section className="py-24 lg:py-28 border-b border-slate-300">
        <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: BLUE }}>
              Our mandate
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Built for analytical rigor and multilateral consensus.
            </h2>
            <p className="mt-8 text-lg text-slate-700 leading-relaxed">
              Kalinga International MUN was established with a singular objective: to build a high-caliber professional platform where students participate in constructive negotiation, refine analytical research, and address vital international matters.
            </p>
            <p className="mt-4 text-lg text-slate-700 leading-relaxed">
              We mirror standard United Nations workflows faithfully. Through realistic simulations, delegates analyze foreign policies, defend global positions, and collaboratively draft workable multilateral resolutions.
            </p>
            <Link
              href="/registration"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold border-b-2 pb-1 hover:gap-3 transition-all"
              style={{ color: BLUE, borderColor: BLUE }}
            >
              Register for the assembly
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] bg-slate-100">
            <Image
              src="https://upload.wikimedia.org/wikipedia/commons/0/05/UN_General_Assembly_hall.jpg"
              alt="UN General Assembly Hall"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="py-24 lg:py-28 bg-[#F2F4F7]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-semibold mb-4" style={{ color: BLUE }}>
              Conference standards
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              Three pillars of assembly execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PILLARS.map((p) => (
              <div key={p.num} className="bg-white p-8 border-t-2 border-[#124191]">
                <p className="text-xs font-bold tracking-widest text-slate-400">{p.num}</p>
                <h3 className="mt-4 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
