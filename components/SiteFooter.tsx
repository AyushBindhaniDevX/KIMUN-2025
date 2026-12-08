import Link from "next/link"
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="bg-[#001135] text-white border-t border-white/10">
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white p-1.5 flex items-center justify-center">
                <Image
                  src="https://kimun497636615.wordpress.com/wp-content/uploads/2025/03/kimun_logo_color.png"
                  alt="Kalinga International MUN"
                  width={26}
                  height={26}
                  className="object-contain"
                />
              </div>
              <div>
                <h3
                  className="text-base font-bold tracking-tight text-white"
                  style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
                >
                  KALINGA INTERNATIONAL MUN
                </h3>
                <p className="text-[11px] uppercase tracking-[0.16em] text-blue-400 font-semibold">
                  Diplomatic Excellence & Global Leadership
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              An institutional Model United Nations assembly dedicated to multilateral diplomacy, policy rigor, and next-generation leadership.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
              Conference
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-white transition-colors">About Assembly</Link></li>
              <li><Link href="/committees" className="hover:text-white transition-colors">Committees</Link></li>
              <li><Link href="/matrix" className="hover:text-white transition-colors">Country Matrix</Link></li>
              <li><Link href="/registration" className="hover:text-white transition-colors">Registration</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/resources" className="hover:text-white transition-colors">Study Guides</Link></li>
              <li><Link href="/delegate" className="hover:text-white transition-colors">Delegate Portal</Link></li>
              <li><Link href="/sponsor-us" className="hover:text-white transition-colors">Partner With Us</Link></li>
              <li><Link href="/oasis-platform" className="hover:text-white transition-colors">Oasis Platform</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-blue-400">
              Secretariat Desk
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>info@kimun.in.net</li>
              <li>+91 82499 79557</li>
              <li>ASBM University, Bhubaneswar</li>
            </ul>
            <div className="flex items-center gap-4 pt-2">
              <a href="https://www.instagram.com/kalingainternationalmun" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-300 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="https://www.facebook.com/kimun24" target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-300 hover:text-white transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© Kalinga International MUN Secretariat. All rights reserved.</p>
          <p className="text-slate-500">Powered by Oasis Conference Operating System</p>
        </div>
      </div>
    </footer>
  )
}
