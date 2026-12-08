'use client'

import { motion } from "framer-motion"
import { ChevronRight, Loader2, ArrowLeft, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"
import { initializeApp } from "firebase/app"
import { getDatabase, ref, get } from "firebase/database"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
}

type Committee = {
  id: string
  name: string
  emoji: string
  type: string
  description: string
  topics: string[]
  eb: EBMember[]
  portfolios: Portfolio[]
  backgroundGuide?: string
  rules?: string
}

type EBMember = {
  id: string
  name: string
  role: string
  bio?: string
  photourl?: string
  instagram?: string
}

type Portfolio = {
  id: string
  country: string
  countryCode: string
  isDoubleDelAllowed: boolean
  isVacant: boolean
  minExperience: number
}

export default function CommitteesPage() {
  const [committees, setCommittees] = useState<Committee[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })

  useEffect(() => {
    const fetchCommittees = async () => {
      try {
        const app = initializeApp(firebaseConfig)
        const db = getDatabase(app)
        const committeesRef = ref(db, 'committees')
        const snapshot = await get(committeesRef)
        
        if (snapshot.exists()) {
          const committeesData = snapshot.val()
          const committeesArray = Object.keys(committeesData).map(key => {
            const rawCommittee = committeesData[key] ?? {}
            const rawTopics = rawCommittee.topics
            const rawEb = rawCommittee.eb
            const rawPortfolios = rawCommittee.portfolios

            const topics = Array.isArray(rawTopics)
              ? rawTopics.filter((topic): topic is string => typeof topic === 'string')
              : rawTopics && typeof rawTopics === 'object'
                ? Object.values(rawTopics).filter((topic): topic is string => typeof topic === 'string')
                : []

            const eb = Array.isArray(rawEb)
              ? rawEb
              : rawEb && typeof rawEb === 'object'
                ? Object.entries(rawEb).map(([memberId, member]) => ({
                    id: memberId,
                    ...(member as Record<string, unknown>)
                  }))
                : []

            const portfolios = Array.isArray(rawPortfolios)
              ? rawPortfolios.map((portfolio, index) => ({
                  id: String(index),
                  ...(portfolio as Record<string, unknown>)
                }))
              : rawPortfolios && typeof rawPortfolios === 'object'
                ? Object.entries(rawPortfolios).map(([portfolioKey, portfolio]) => ({
                    id: portfolioKey,
                    ...(portfolio as Record<string, unknown>)
                  }))
                : []

            return {
              id: key,
              ...rawCommittee,
              topics,
              eb,
              portfolios
            }
          })
          setCommittees(committeesArray)
        }
        setLoading(false)
      } catch (err) {
        setError('Failed to load committees data')
        setLoading(false)
      }
    }

    fetchCommittees()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900">
        <div className="text-center p-8">
          <div className="animate-spin flex justify-center mb-4">
            <Loader2 className="h-8 w-8 text-[#124191]" />
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Loading committees system...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-8 rounded-2xl max-w-md border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-2">Error Loading Councils</h2>
          <p className="text-sm text-slate-500 mb-6">{error}</p>
          <Button onClick={() => window.location.reload()} className="w-full bg-[#124191] hover:bg-[#0c2d6b] text-white">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F2F4F7] text-[#001135] antialiased selection:bg-[#005AFF] selection:text-white">
      <SiteHeader dark />

      {/* Nokia-Style Hero Header */}
      <section className="relative min-h-[50vh] flex items-center bg-[#001135] text-white overflow-hidden pt-24 pb-14">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/f/ff/General_Assembly_of_the_United_Nations.jpg"
            alt="United Nations Council Chamber"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001135] via-[#001135]/85 to-[#001135]/60" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full text-left space-y-4">
          <div className="text-xs font-bold text-blue-400 uppercase tracking-[0.18em]">Active Forums</div>
          <h1
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Conference Committees
          </h1>
          <p className="text-slate-300 max-w-2xl text-base md:text-lg leading-relaxed">
            Explore the specialized councils, scheduled agendas, and executive leadership panels configured for Kalinga International MUN.
          </p>
        </div>
      </section>

      {/* Core Grid Showcase */}
      <section ref={ref1} className="py-16 container mx-auto px-6 max-w-7xl relative z-10">
        <motion.div initial={{ opacity: 0 }} animate={inView1 ? { opacity: 1 } : {}} transition={{ duration: 0.4 }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {committees.map((committee) => {
              const portfolios = committee.portfolios ?? []
              const topics = committee.topics ?? []
              const ebMembers = committee.eb ?? []

              return (
                <motion.div key={committee.id} whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="relative flex">
                  <Card className="bg-white border border-slate-200 rounded-none overflow-hidden shadow-sm flex flex-col justify-between w-full hover:border-slate-300 transition-colors">
                    <div>
                      <div className="relative h-40 bg-slate-100 border-b border-slate-100">
                        <Image
                          src={`https://placehold.co/600x400/f8fafc/cbd5e1?text=${encodeURIComponent(committee.name)}`}
                          alt={committee.name}
                          fill
                          className="object-cover opacity-90 mix-blend-multiply"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent p-4">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-semibold text-[#124191] bg-white border border-slate-100 px-2 py-0.5 rounded-none shadow-sm">
                              {portfolios.filter(p => p.isVacant).length} of {portfolios.length} positions open
                            </span>
                            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase rounded-none bg-slate-100 border border-slate-200 text-slate-600">
                              {committee.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base font-bold text-slate-900 leading-snug">{committee.name}</CardTitle>
                        <CardDescription className="text-xs text-slate-500 leading-relaxed pt-1">{committee.description}</CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-5">
                        <div className="space-y-2">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Council Agenda</h4>
                          <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                            {topics.map((topic, i) => (
                              <li key={i} className="leading-normal">{topic}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-50">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Executive Board</h4>
                          <div className="space-y-2">
                            {ebMembers.map((member, index) => (
                              <div key={member.id || `${member.name}-${index}`} className="flex items-center justify-between p-2.5 bg-slate-50/70 border border-slate-200/60 rounded-none text-xs">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-slate-200 bg-white shrink-0">
                                    {member.photourl ? (
                                      <Image src={member.photourl} alt={member.name} fill className="object-cover" />
                                    ) : (
                                      <div className="w-full h-full flex items-center justify-center">
                                        <User className="w-3.5 h-3.5 text-slate-400" />
                                      </div>
                                    )}
                                  </div>
                                  <div className="min-w-0">
                                    <h5 className="font-bold text-slate-800 truncate">{member.name}</h5>
                                    {member.instagram && (
                                      <a href={`https://instagram.com/${member.instagram}`} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-400 hover:text-[#124191] transition-colors block truncate">
                                        @{member.instagram}
                                      </a>
                                    )}
                                  </div>
                                </div>
                                <span className="text-[10px] font-bold text-[#124191] bg-indigo-50/50 border border-indigo-100/50 px-2 py-0.5 rounded-none shrink-0">
                                  {member.role}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                    
                    {(committee.backgroundGuide || committee.rules) && (
                      <CardFooter className="bg-slate-50/50 border-t border-slate-100 p-4 gap-2 flex-wrap">
                        {committee.backgroundGuide && (
                          <a href={committee.backgroundGuide} target="_blank" rel="noopener noreferrer" className="flex-1 text-center text-xs font-semibold bg-white border border-slate-200 hover:border-slate-300 text-slate-700 py-2 rounded-none shadow-sm transition-colors">
                            Background Guide
                          </a>
                        )}
                        {committee.rules && (
                          <a href={committee.rules} target="_blank" rel="noopener noreferrer" className="flex-1 text-center text-xs font-semibold bg-white border border-slate-200 hover:border-slate-300 text-slate-700 py-2 rounded-none shadow-sm transition-colors">
                            Rules of Procedure
                          </a>
                        )}
                      </CardFooter>
                    )}
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </section>

      {/* Registration Callout Section */}
      <section ref={ref3} className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6 max-w-4xl text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={inView3 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Ready to Select Your Assignment?</h2>
            <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed mt-2">
              Onboarding registration is fully open. Seat distributions follow a timeline tracking first-come entries relative to our live ledger matrix.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
              <Link href="/registration">
                <Button className="w-full sm:w-auto bg-[#124191] hover:bg-[#0c2d6b] text-white font-semibold px-6 py-5 text-xs rounded-none inline-flex items-center gap-1 shadow-sm">
                  Register For Council <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/resources">
                <Button variant="outline" className="w-full sm:w-auto border-slate-200 text-slate-700 bg-white hover:bg-slate-50 font-semibold px-6 py-5 text-xs rounded-none shadow-sm">
                  Access Study Materials
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}