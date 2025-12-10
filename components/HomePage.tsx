import React from 'react'
import Image from 'next/image'

// Single-file React component (Next.js-friendly) for MSCI Labs Home Page

// Built with Tailwind CSS classes. Copy this into your Next.js pages or components folder.

// Replace images/placeholders with real assets. Tailwind and next/image optional.

export default function HomePage() {
  const pillars = [
    {
      id: 1,
      title: 'Game Development & Outsourcing',
      subtitle: 'From casual to MMO — full-cycle game production and live-ops.',
      bullets: ['Game design & dev', 'Art & animation outsourcing', 'Live-ops & ops'],
    },
    {
      id: 2,
      title: 'Media & Marketing',
      subtitle: 'Creative campaigns, influencer networks & cinematic trailers.',
      bullets: ['Campaign strategy', 'Influencer partnerships', 'Video & trailers'],
    },
    {
      id: 3,
      title: 'AI Integration',
      subtitle: 'AI-first features, custom LLMs, analytics & automation.',
      bullets: ['Custom LLMs', 'AI automation', 'Data-driven features'],
    },
    {
      id: 4,
      title: '3D, Events & Simulation',
      subtitle: 'Stage design, 3D cinematic, VR/AR experiences & industrial sims.',
      bullets: ['Stage & event design', '3D cinematic', 'VR/AR & simulation'],
    },
    {
      id: 5,
      title: 'Blockchain for Enterprise',
      subtitle: 'Payments, tokenization, secure storage & on-chain automation.',
      bullets: ['Payments & wallets', 'Tokenization', 'Secure infra'],
    },
  ]

  const projects = [
    { id: 1, name: 'Project Atlas', desc: 'Cross-platform mid-core game — 2M MAU target', tag: 'Game' },
    { id: 2, name: 'Neon Launch', desc: 'Brand campaign & cinematic trailer for launch', tag: 'Media' },
    { id: 3, name: 'Aegis AI', desc: 'AI assistant integrated into enterprise app', tag: 'AI' },
  ]

  const team = [
    { id: 1, name: 'Nguyen Duc Thuan', role: 'Project Lead & Game Architect' },
    { id: 2, name: 'Jack (huantt)', role: 'Senior Technical Lead — Backend & DevOps' },
    { id: 3, name: 'SkyTik', role: 'Senior Backend & Web Integration' },
    { id: 4, name: 'Yellow Umbrella', role: 'Lead Game Developer & SDK Owner' },
    { id: 5, name: 'Van Phat', role: 'Game Developer — Unity & Cross-engine' },
    { id: 6, name: 'Le Nghia Dung', role: 'Frontend & Documentation Support' },
  ]

  return (
    <div className="min-h-screen relative text-slate-900">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/Bgweb.jpg"
          alt="Background"
          fill
          priority
          quality={90}
          className="object-cover"
          style={{ objectPosition: 'center' }}
        />
        {/* Overlay để text dễ đọc hơn */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-white/70 border-b">
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-red-600 to-green-600 flex items-center justify-center text-white font-bold">MS</div>
            <div className="font-semibold">MSCI Labs</div>
          </div>
          <div className="hidden md:flex items-center space-x-6 text-sm">
            <a className="hover:underline" href="#capabilities">Capabilities</a>
            <a className="hover:underline" href="#portfolio">Portfolio</a>
            <a className="hover:underline" href="#team">Team</a>
            <a className="hover:underline" href="#contact">Contact</a>
          </div>
          <div className="hidden md:block">
            <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:brightness-90">Work With Us</a>
          </div>
          <div className="md:hidden">
            <button aria-label="open menu" className="p-2">☰</button>
          </div>
        </nav>
      </header>

      <main className="pt-28">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-24">
              <div>
                <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">MSCI Labs — Building the Future of Games, AI, Blockchain & Immersive Tech</h1>
                <p className="mt-6 text-lg text-slate-600 max-w-xl">A full-stack innovation studio delivering end-to-end products — game development, AI integration, 3D cinematic, event design, and enterprise blockchain solutions.</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#capabilities" className="inline-flex items-center px-5 py-3 rounded-lg bg-gradient-to-r from-red-600 to-green-600 text-white font-semibold">Explore Capabilities</a>
                  <a href="#contact" className="inline-flex items-center px-5 py-3 rounded-lg border border-slate-200 text-sm">Partner With Us</a>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <div className="p-3 bg-white/60 rounded-lg border">
                    <div className="text-xs font-semibold text-slate-500">Years</div>
                    <div className="text-2xl font-bold">7+</div>
                  </div>
                  <div className="p-3 bg-white/60 rounded-lg border">
                    <div className="text-xs font-semibold text-slate-500">Services</div>
                    <div className="text-2xl font-bold">5 Pillars</div>
                  </div>
                  <div className="p-3 bg-white/60 rounded-lg border">
                    <div className="text-xs font-semibold text-slate-500">Scope</div>
                    <div className="text-2xl font-bold">Global</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                {/* Placeholder visual: replace with a 3D loop or hero video */}
                <div className="h-80 rounded-2xl bg-gradient-to-tr from-red-700 via-red-600 to-green-600 shadow-2xl flex items-center justify-center text-white">
                  <div className="text-center px-6">
                    <div className="text-xl font-semibold">🎄 Hero 3D Loop / Video</div>
                    <div className="mt-2 text-sm opacity-80">Replace with WebM/MP4 or canvas render</div>
                  </div>
                </div>

                {/* floating cards */}
                <div className="absolute -bottom-6 left-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3 bg-white rounded-lg shadow border w-44">
                    <div className="text-xs text-slate-400">Featured</div>
                    <div className="text-sm font-semibold">Cross-platform Game</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg shadow border w-44">
                    <div className="text-xs text-slate-400">Case</div>
                    <div className="text-sm font-semibold">AI Assistant</div>
                  </div>
                  <div className="p-3 bg-white rounded-lg shadow border w-44">
                    <div className="text-xs text-slate-400">Studio</div>
                    <div className="text-sm font-semibold">3D & Events</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle decorative SVG */}
          <svg className="absolute right-0 top-0 -translate-y-12 opacity-20" width="420" height="420" viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="210" cy="210" r="200" stroke="url(#g)" strokeWidth="12" />
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#DC2626" />
                <stop offset="1" stopColor="#16A34A" />
              </linearGradient>
            </defs>
          </svg>
        </section>

        {/* CAPABILITIES / PILLARS */}
        <section id="capabilities" className="pt-10 pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-3xl font-bold">What We Do</h2>
            <p className="mt-3 text-slate-600 max-w-2xl">Five pillars of expertise to help companies build, launch and scale modern digital products.</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pillars.map((p) => (
                <article key={p.id} className="rounded-2xl border p-6 bg-white shadow-sm hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm text-slate-500">{p.subtitle}</p>
                    </div>
                    <div className="text-3xl font-bold text-red-600">{String(p.id).padStart(2, '0')}</div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {p.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="w-2 h-2 mt-2 rounded-full bg-red-500" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <a className="text-red-600 font-medium text-sm hover:underline" href="#">See services →</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Selected Work</h2>
                <p className="mt-2 text-slate-600">A curated selection of projects showcasing our multi-discipline capabilities.</p>
              </div>
              <div>
                <a href="#" className="text-sm text-red-600 font-medium">View portfolio →</a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <div key={proj.id} className="rounded-xl overflow-hidden bg-white border shadow-sm">
                  <div className="h-40 bg-gradient-to-br from-red-600 to-green-600 flex items-center justify-center text-white">Visual</div>
                  <div className="p-4">
                    <div className="text-sm text-slate-500">{proj.tag}</div>
                    <h3 className="font-semibold mt-1">{proj.name}</h3>
                    <p className="mt-2 text-sm text-slate-600">{proj.desc}</p>
                    <div className="mt-4">
                      <a className="text-red-600 text-sm font-medium" href="#">Case study →</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl font-bold">About MSCI Labs</h2>
              <p className="mt-4 text-slate-600">MSCI Labs is a global multi-technology studio that builds products across gaming, AI, blockchain and immersive media. We partner with enterprises and brands to architect, build and operate digital products that scale.</p>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="p-4 bg-slate-50 rounded-lg border">
                  <div className="text-xs text-slate-500">Approach</div>
                  <div className="font-semibold">End-to-end product delivery</div>
                </li>
                <li className="p-4 bg-slate-50 rounded-lg border">
                  <div className="text-xs text-slate-500">Strength</div>
                  <div className="font-semibold">Multi-disciplinary teams</div>
                </li>
                <li className="p-4 bg-slate-50 rounded-lg border">
                  <div className="text-xs text-slate-500">Scale</div>
                  <div className="font-semibold">Enterprise-ready</div>
                </li>
                <li className="p-4 bg-slate-50 rounded-lg border">
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="font-semibold">Vietnam-based, global reach</div>
                </li>
              </ul>
            </div>
            <div>
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-red-600 to-green-600 h-80 flex items-center justify-center text-white">
                <div className="text-center max-w-xs">
                  <div className="font-bold text-lg">🎅 Office & Studio Visual</div>
                  <div className="mt-2 text-sm opacity-80">Replace with team photo or cinematic render</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold">The Builders Behind MSCI</h2>
            <p className="mt-2 text-slate-600">Cross-functional experts in game design, engineering, AI, 3D and blockchain.</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((m) => (
                <div key={m.id} className="rounded-xl bg-white border p-6 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-red-600 to-green-600 flex items-center justify-center text-white font-semibold">{m.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                  <div>
                    <div className="font-semibold">{m.name}</div>
                    <div className="text-sm text-slate-500">{m.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA + Contact */}
        <section id="contact" className="py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="rounded-2xl p-8 bg-gradient-to-r from-white to-slate-50 border shadow">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold">Let&apos;s Build the Future Together</h3>
                  <p className="mt-3 text-slate-600">Tell us about your project — we&apos;ll reply within 48 hours.</p>

                  <div className="mt-6 flex gap-3">
                    <a href="#" className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium">Partner With Us</a>
                    <a href="#" className="px-4 py-2 rounded-lg border">Careers</a>
                  </div>
                </div>

                <form className="space-y-4">
                  <div>
                    <label className="text-sm text-slate-600">Name</label>
                    <input className="mt-1 w-full rounded-md border p-3" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Company / Project</label>
                    <input className="mt-1 w-full rounded-md border p-3" placeholder="Company or Project name" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Email</label>
                    <input className="mt-1 w-full rounded-md border p-3" placeholder="you@company.com" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Message</label>
                    <textarea className="mt-1 w-full rounded-md border p-3 h-24" placeholder="Tell us what you want to build" />
                  </div>
                  <div>
                    <button type="button" className="px-4 py-3 rounded-lg bg-red-600 text-white font-semibold">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t py-8 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-red-600 to-green-600 flex items-center justify-center text-white font-bold">MS</div>
              <div>
                <div className="font-semibold">MSCI Labs</div>
                <div className="text-sm text-slate-500">Multi-tech innovation studio</div>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-slate-600">
              <a href="#">About</a>
              <a href="#">Capabilities</a>
              <a href="#">Portfolio</a>
              <a href="#">Contact</a>
            </div>

            <div className="text-sm text-slate-500">© {new Date().getFullYear()} MSCI Labs. All rights reserved.</div>
          </div>
        </footer>
      </main>
      </div>
    </div>
  )
}

