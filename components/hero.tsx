"use client"

import { useState } from "react"

export default function Hero() {
  const [showResume, setShowResume] = useState(false)

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Text */}
          <div className="space-y-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-balance">
                <span className="text-foreground">I am </span>
                <span className="text-accent">Surendhar</span>
              </h1>
              <p className="text-lg text-foreground/70 mt-4">
                College student with a vision to become a full-stack developer
              </p>
            </div>

            <p className="text-foreground/60 leading-relaxed">
              I'm passionate about building modern, clean, and functional web applications using today's latest
              technologies. Currently pursuing B.Tech in Information Technology, I combine academic knowledge with
              practical development experience.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => setShowResume(true)}
                className="px-6 py-3 bg-accent text-background font-semibold rounded hover:bg-accent/90 transition-colors text-center"
              >
                Download Resume
              </button>
              <a
                href="#contact"
                className="px-6 py-3 border border-accent text-accent font-semibold rounded hover:bg-accent/10 transition-colors text-center"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-lg border-2 border-accent/30 overflow-hidden hover:border-accent transition-colors duration-300 shadow-lg hover:shadow-accent/20">
              <img
                src="/images/whatsapp-20image-202025-11-21-20at-2012.jpg"
                alt="Surendhar R Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {showResume && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background border border-accent/20 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-accent">Resume</h3>
              <button
                onClick={() => setShowResume(false)}
                className="text-foreground hover:text-accent transition-colors text-2xl"
              >
                ✕
              </button>
            </div>
            <img src="/resume.jpg" alt="Surendhar R Resume" className="w-full h-auto rounded-lg" />
            <a
              href="/resume.jpg"
              download="Surendhar_R_Resume.jpg"
              className="mt-4 inline-block px-4 py-2 bg-accent text-background font-semibold rounded hover:bg-accent/90 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </section>
  )
}
