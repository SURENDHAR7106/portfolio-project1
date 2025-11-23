"use client"

import { useState } from "react"

interface Certificate {
  title: string
  image: string
}

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)

  const certificates: Certificate[] = [
    { title: "Introduction to Modern AI (Cisco)", image: "/modern-ai.jpg" },
    { title: "Introduction to Cybersecurity (Cisco)", image: "/cyber.jpg" },
    { title: "Introduction to Data Science (Cisco)", image: "/data-science.jpg" },
    { title: "Cybersecurity Workshop – Yuvenza", image: "/cyber-security-yuvenza.jpg" },
    { title: "CCNA: Introduction to Networks (Cisco)", image: "/ccna-networks.jpg" },
    { title: "Financial Literacy Certificate – Wadhwani Foundation", image: "/financial-literacy.jpg" },
  ]

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-balance mb-12">
          <span className="text-accent">Certificates</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-background/50 border border-accent/20 rounded-lg p-4 hover:border-accent/50 transition-colors group cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-foreground font-medium group-hover:text-accent transition-colors">{cert.title}</p>
                </div>
                <svg
                  className="w-5 h-5 text-accent/50 group-hover:text-accent transition-colors flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path
                    fillRule="evenodd"
                    d="M4 5a2 2 0 012-2 1 1 0 000 2 1 1 0 100 2H3a1 1 0 01-1-1V5a1 1 0 011-1h1zm12 0a1 1 0 100 2H9a1 1 0 000-2h7zm0 6a1 1 0 100 2h1v2a2 2 0 01-2 2H9.414l1.293 1.293a1 1 0 001.414-1.414L9.828 12l2.879-2.879a1 1 0 00-1.414-1.414L9.414 10H16a2 2 0 012 2v2h1a1 1 0 100-2h-1V9a1 1 0 01-1-1V5h1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <button
                onClick={() => cert.image && setSelectedCert(cert)}
                className={`mt-3 text-xs font-medium ${
                  cert.image ? "text-accent hover:underline cursor-pointer" : "text-accent/50 cursor-default"
                }`}
              >
                View Certificate →
              </button>
            </div>
          ))}
        </div>
      </div>

      {selectedCert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background border border-accent/20 rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-auto">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-accent">{selectedCert.title}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-foreground hover:text-accent transition-colors"
              >
                ✕
              </button>
            </div>
            <img
              src={selectedCert.image || "/placeholder.svg"}
              alt={selectedCert.title}
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  )
}
