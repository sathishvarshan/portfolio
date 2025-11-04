import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Mail } from "lucide-react";

// Single-file, production-friendly React component for a modern portfolio.
// Uses Tailwind CSS utility classes for styling.
// Requirements: Tailwind CSS and Framer Motion installed in the host project.

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Chobi — Social Video App",
      tags: ["Swift", "Live Streaming", "Short Videos", "Multi-host"],
      description:
        "A TikTok-like short-video platform with multi-host live streaming, adaptive bitrate, and low-latency chat.",
      repo: "#",
      live: "#",
    },
    {
      id: 2,
      title: "LoopCharge EV — Charging Management",
      tags: ["iOS", "Maps", "Realtime"],
      description:
        "A smart EV charging manager with cluster-based maps, reservation, and usage analytics.",
      repo: "#",
      live: "#",
    },
    {
      id: 3,
      title: "Scanner — QR & Vision Toolkit",
      tags: ["Swift", "AVFoundation", "Computer Vision"],
      description:
        "Custom square-area QR scanner, on-device vision processing, and smooth UX for scanning workflows.",
      repo: "#",
      live: "#",
    },
  ];

  const skills = [
    "Swift / SwiftUI",
    "iOS Architecture (MVC/MVVM/Coordinator)",
    "React / Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Firebase / FCM",
    "Google Maps / GMSMapView",
    "CI/CD (GitHub Actions)",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="flex items-center justify-between mb-12">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Sathish Varshan
            </h1>
            <p className="text-sm md:text-base text-gray-600">iOS & Frontend Engineer — Portfolio</p>
          </div>

          <nav className="flex items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center px-4 py-2 rounded-lg border border-transparent hover:shadow-md hover:-translate-y-0.5 transition"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-4 py-2 bg-slate-900 text-white rounded-lg shadow-md hover:opacity-95 transition"
            >
              Contact
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-indigo-600 font-semibold">
              Hello — I'm a product-minded iOS and frontend developer.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              Crafting delightful, high-performance apps and interfaces for mobile and web.
            </h2>

            <p className="text-gray-700">
              I build clean, maintainable apps with a focus on UX, accessibility and measurable
              performance. My recent work includes short-video social features, maps-based EV
              experiences, and camera/vision tooling for scanner apps.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="#projects"
                className="px-4 py-2 rounded-lg border hover:shadow-md transition"
              >
                See projects
              </a>
              <a
                href="#contact"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white shadow hover:opacity-95 transition"
              >
                Let's talk
              </a>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-600 mt-4">
              <div className="flex items-center gap-2">
                <Github size={18} /> <span>github.com/yourhandle</span>
              </div>
              <div className="flex items-center gap-2">
                <ExternalLink size={18} /> <span>live-demo.example</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-lg p-6"
            aria-hidden
          >
            {/* Mock device card */}
            <div className="rounded-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-500 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase opacity-80">Featured Project</div>
                    <div className="text-lg font-semibold">Chobi — Multi-host Live</div>
                  </div>
                  <div className="text-xs opacity-90">iOS · Swift</div>
                </div>

                <p className="mt-4 text-sm opacity-90">
                  Short video platform with multi-host live streaming, low-latency chat and
                  moderation tools built for scale.
                </p>
              </div>

              <div className="p-4 grid grid-cols-3 gap-2">
                <div className="h-28 bg-gray-50 rounded-md flex items-center justify-center text-xs text-gray-400">Screenshot</div>
                <div className="h-28 bg-gray-50 rounded-md flex items-center justify-center text-xs text-gray-400">Screenshot</div>
                <div className="h-28 bg-gray-50 rounded-md flex items-center justify-center text-xs text-gray-400">Screenshot</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-16">
          <h3 className="text-xl font-bold mb-6">Selected projects</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: p.id * 0.06 }}
                className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-lg">{p.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{p.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded bg-gray-100">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <a href={p.repo} aria-label={`Open ${p.title} repo`} className="inline-flex items-center gap-2 text-sm">
                    <Github size={16} /> Repo
                  </a>
                  <a href={p.live} aria-label={`Open ${p.title} live`} className="inline-flex items-center gap-2 text-sm">
                    <ExternalLink size={16} /> Live
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Skills & Timeline */}
        <section className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h4 className="font-semibold mb-4">Core Skills</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
              {skills.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500 inline-block" /> {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h4 className="font-semibold mb-4">Education & Experience</h4>
            <div className="text-sm text-gray-700 space-y-4">
              <div>
                <div className="font-medium">B.E. — Computer Science</div>
                <div className="text-xs text-gray-600">Anna University • 2016 — 2020</div>
                <div className="mt-2">Bulletin: Graduated with practical experience in iOS & mobile-first UX.</div>
              </div>

              <div>
                <div className="font-medium">Senior iOS Engineer — SomeCompany</div>
                <div className="text-xs text-gray-600">2022 — Present</div>
                <div className="mt-2">Built payment flows, maps integrations and camera tooling for consumer apps.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-white rounded-2xl p-6 shadow-sm">
          <h4 className="font-semibold text-lg mb-4">Get in touch</h4>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-700">Interested in working together, hiring, or a quick chat? Fill the form or email me directly.</p>

              <div className="mt-6 space-y-3 text-sm text-gray-700">
                <div className="flex items-center gap-3">
                  <Mail size={16} /> <span>your.email@example.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <ExternalLink size={16} /> <span>linkedin.com/in/yourprofile</span>
                </div>
              </div>
            </div>

            <form
              action="#"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thanks! This is a demo form. Replace with your form handler.");
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 gap-2">
                <label className="text-xs">Name</label>
                <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Your name" required />
              </div>

              <div className="grid grid-cols-1 gap-2">
                <label className="text-xs">Email</label>
                <input type="email" className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="you@domain.com" required />
              </div>

              <div className="grid grid-cols-1 gap-2">
                <label className="text-xs">Message</label>
                <textarea className="w-full rounded-lg border px-3 py-2 text-sm" rows={4} placeholder="Quick message" required />
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">Send</button>
                <a href="/resume.pdf" className="text-sm underline">Download resume</a>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Sathish Varshan — Built with attention to detail.
        </footer>
      </div>
    </div>
  );
}
