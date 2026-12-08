"use client"

import { motion } from "framer-motion"
import { Download, FileText, Video, ChevronRight, ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SiteHeader } from "@/components/SiteHeader"
import { SiteFooter } from "@/components/SiteFooter"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"
import { initializeApp } from "firebase/app"
import { getDatabase, ref, get } from "firebase/database"

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const db = getDatabase(app)

type Resource = {
  id: string
  title: string
  description: string
  type: 'guide' | 'rules' | 'template' | 'training'
  url: string
  committee?: string
  pages?: number
  includes?: string[]
  format?: string
}

export default function ResourcesPage() {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.1 })

  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const resourcesRef = ref(db, 'resources')
        const snapshot = await get(resourcesRef)
        
        if (snapshot.exists()) {
          const resourcesData = snapshot.val()
          const resourcesList = Object.keys(resourcesData).map(key => ({
            id: key,
            ...resourcesData[key]
          }))
          setResources(resourcesList)
        } else {
          setResources([])
        }
        setLoading(false)
      } catch (err) {
        console.error('Error fetching resources:', err)
        setError('Failed to load resources')
        setLoading(false)
      }
    }

    fetchResources()
  }, [])

  const getResourcesByType = (type: string) => {
    return resources.filter(resource => resource.type === type)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-900">
        <div className="text-center p-8">
          <div className="animate-spin flex justify-center mb-4">
            <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full"></div>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Loading resources system...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
        <div className="text-center p-8 bg-white rounded-2xl max-w-md border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold mb-2">Error Loading Materials</h2>
          <p className="text-sm text-slate-500 mb-6">{error}</p>
          <Button onClick={() => window.location.reload()} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#001135] antialiased selection:bg-[#005AFF] selection:text-white">
      <SiteHeader dark />

      {/* Nokia-Style Hero Header */}
      <section className="relative min-h-[50vh] flex items-center bg-[#001135] text-white overflow-hidden pt-24 pb-14">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/2/23/The_General_Assembly%2C_United_Nations_%28926057573%29.jpg"
            alt="United Nations General Assembly"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#001135] via-[#001135]/85 to-[#001135]/60" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 relative z-10 w-full text-left space-y-4">
          <div className="text-xs font-bold text-blue-400 uppercase tracking-[0.18em]">Preparation Center</div>
          <h1
            className="text-4xl md:text-6xl font-bold text-white tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
          >
            Delegate Resources
          </h1>
          <p className="text-slate-300 max-w-2xl text-base md:text-lg leading-relaxed">
            Access study guides, structural rules, and document templates to prepare for Kalinga International MUN.
          </p>
        </div>
      </section>

      {/* Resources Hub */}
      <section ref={ref1} className="py-16 max-w-7xl mx-auto px-6">
        <Tabs defaultValue="guides" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-10 bg-white border border-slate-200 p-1 rounded-xl shadow-sm h-auto gap-1">
            {[
              { value: "guides", label: "Study Guides" },
              { value: "rules", label: "Rules of Procedure" },
              { value: "templates", label: "Document Templates" },
              { value: "training", label: "Training Guides" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="text-xs font-semibold py-2.5 rounded-lg text-slate-600 data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 transition-all"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Study Guides tab */}
          <TabsContent value="guides">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getResourcesByType('guide').map((resource) => (
                <Card key={resource.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold text-slate-900 leading-snug">{resource.title}</CardTitle>
                    {resource.committee && (
                      <CardDescription className="text-xs text-indigo-600 font-semibold pt-1">
                        {resource.committee}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-3 flex-grow">
                    <div className="flex items-center text-xs font-medium text-slate-400">
                      <FileText className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
                      <span>{resource.pages || 'N/A'} pages • PDF Format</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{resource.description}</p>
                  </CardContent>
                  <CardFooter className="bg-slate-50/50 border-t border-slate-100 pt-4">
                    <Button asChild size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-4">
                      <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
                        <Download className="h-3.5 w-3.5" /> Download Guide
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Rules of Procedure Tab */}
          <TabsContent value="rules">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {getResourcesByType('rules').map((resource) => (
                <Card key={resource.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm p-6 space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-snug">{resource.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 font-medium">
                      {resource.committee || 'Standard institutional procedures for all committees.'}
                    </p>
                    {resource.description && (
                      <p className="text-xs text-slate-500 leading-relaxed mt-3">{resource.description}</p>
                    )}
                  </div>
                  <Button asChild size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-4 mt-2">
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
                      <Download className="h-3.5 w-3.5" /> Download Guidelines
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getResourcesByType('template').map((resource) => (
                <Card key={resource.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base font-bold text-slate-900 leading-snug">{resource.title}</CardTitle>
                    <CardDescription className="text-xs text-slate-400">{resource.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 flex-grow">
                    {resource.includes && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Document Scope:</span>
                        <ul className="text-xs text-slate-500 space-y-1 list-disc list-inside">
                          {resource.includes.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                      </div>
                    )}
                    {resource.format && (
                      <div className="text-xs text-slate-500 font-medium">
                        <span className="text-slate-400">File Type:</span> {resource.format}
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="bg-slate-50/50 border-t border-slate-100 pt-4">
                    <Button asChild size="sm" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-4">
                      <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
                        <Download className="h-3.5 w-3.5" /> Download Template
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Training Tab */}
          <TabsContent value="training">
            <div className="grid grid-cols-1 gap-4 max-w-3xl">
              {getResourcesByType('training').map((resource) => (
                <Card key={resource.id} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-2.5 shrink-0 mt-0.5">
                      {resource.format?.includes('video') ? (
                        <Video className="text-indigo-600 h-5 w-5" />
                      ) : (
                        <FileText className="text-indigo-600 h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{resource.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed mt-1 max-w-xl">{resource.description}</p>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm" className="border-slate-200 shrink-0 text-slate-700 font-semibold text-xs bg-white hover:bg-slate-50 h-9">
                    <a href={resource.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1">
                      {resource.format?.includes('video') ? 'Watch Briefing' : 'Open Document'}
                      <ChevronRight className="h-3 w-3" />
                    </a>
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Accordion FAQ Section */}
      <section ref={ref2} className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">Help Center</span>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {[
              {
                question: "What is a position paper and why is it required?",
                answer: "A position paper summarizes your assigned country's explicit stance on the specified committee topics. It provides essential historical background, policy justifications, and operational proposals. Submitting this artifact cleanly is mandatory to qualify for delegate awards."
              },
              {
                question: "How should I properly prepare for committee debate?",
                answer: "We recommend reviewing our released study guides thoroughly, analyzing your assigned nation's factual foreign policy ledger, reading up on the structural Rules of Procedure documents, and mapping out potential resolution alliances."
              },
              {
                question: "What is the official dress code protocol?",
                answer: "Delegates must strictly adhere to Western business formal attire (suits, blazers, formal trousers/skirts) during all official council schedules. National historical attire is also fully permitted. Casual elements are not allowed in sessions."
              },
              {
                question: "How are individual delegate awards evaluated?",
                answer: "Awards (including Best Delegate and Outstanding Delegate metrics) are audited by committee directors. Criteria focus on policy consistency, qualitative debate value, resolution leadership, and collaborative diplomacy parameters."
              },
              {
                question: "Can I request specific allocation pairings?",
                answer: "Yes, you can register committee parameters during initial onboarding. Allocations operate on a strict first-come, first-served sequence based on remaining live ledger matrix vacancies."
              }
            ].map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-slate-200 bg-slate-50/40 rounded-xl px-5 py-1">
                <AccordionTrigger className="text-sm font-bold text-slate-800 hover:text-indigo-600 hover:no-underline transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs text-slate-500 leading-relaxed pb-4 border-t border-slate-200/40 pt-3">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Support CTA Callout */}
      <section ref={ref3} className="py-20 bg-white text-center px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Need Additional Materials?</h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed">
            If your assigned committee requires specialized documentation or you require additional clarification regarding reporting rules, please contact our support team.
          </p>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-5 rounded-lg text-xs inline-flex items-center gap-1.5 shadow-md">
            Contact Academic Team <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}