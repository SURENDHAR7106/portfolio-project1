"use client"

import { useState } from "react"

export default function Projects() {
  const [viewCodeProject, setViewCodeProject] = useState<string | null>(null)

  const projects = [
    {
      title: "AI Health Guidance Project",
      description:
        "A project focused on providing AI-powered health suggestions using modern algorithms. Get personalized health recommendations based on your input.",
      image: "/ai-health-guidance-robot.jpg",
      tags: ["Python", "AI", "Healthcare"],
      htmlFile: "/ai-health-guidance-index.html",
      hasImage: true,
      profileImage: "/images/whatsapp-20image-202025-11-21-20at-2012.jpg",
    },
    {
      title: "Weather App",
      description:
        "A simple, clean weather application fetching real-time weather API data. Get current weather, forecasts, and detailed weather information.",
      image: "/weather-app-dashboard.jpg",
      tags: ["React", "API", "Real-time Data"],
      hasCode: true,
    },
  ]

  const weatherAppCode = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Weather App - Real-time Weather Dashboard</title>
    <meta name="description" content="Get real-time weather, forecasts, and detailed weather information" />
    <meta name="author" content="Weather App" />
    <meta property="og:title" content="WEATHER APP - Real-time Weather Dashboard" />
    <meta property="og:description" content="Get real-time weather, forecasts, and detailed weather information" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://example.com/weather-og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@weather_app" />
    <meta name="twitter:image" content="https://example.com/weather-twitter-image.png" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"><\/script>
  </body>
</html>`

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-balance mb-12">
          <span className="text-accent">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-background/50 border border-accent/20 rounded-lg overflow-hidden hover:border-accent/50 transition-colors hover:shadow-lg hover:shadow-accent/10"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-foreground/70 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs bg-accent/10 text-accent rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.htmlFile ? (
                    <button
                      onClick={() => setViewCodeProject(project.title)}
                      className="flex-1 px-4 py-2 border border-accent text-accent rounded text-center hover:bg-accent/10 transition-colors text-sm font-medium"
                    >
                      View Code
                    </button>
                  ) : project.hasCode ? (
                    <button
                      onClick={() => setViewCodeProject(project.title)}
                      className="flex-1 px-4 py-2 border border-accent text-accent rounded text-center hover:bg-accent/10 transition-colors text-sm font-medium"
                    >
                      View Code
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {viewCodeProject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background border border-accent/20 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b border-accent/20 sticky top-0 bg-background">
              <h3 className="text-xl font-bold text-foreground">{viewCodeProject}</h3>
              <button
                onClick={() => setViewCodeProject(null)}
                className="text-foreground/70 hover:text-foreground transition-colors text-2xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              {viewCodeProject === "AI Health Guidance Project" && (
                <div className="space-y-4">
                  <div className="rounded-lg overflow-hidden border border-accent/20">
                    <img
                      src="/ai-health-guidance-code.png"
                      alt="AI Health Guidance Project HTML Code"
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="text-foreground/70 text-sm">
                    <p className="mb-2">
                      HTML structure for the AI Health Guidance project showing the meta tags and document setup.
                    </p>
                  </div>
                </div>
              )}

              {viewCodeProject === "Weather App" && (
                <div className="space-y-4">
                  <p className="text-foreground text-sm mb-2">HTML Structure:</p>
                  <pre className="bg-foreground/5 border border-accent/20 rounded p-4 text-xs text-foreground/80 overflow-x-auto">
                    <code>{weatherAppCode}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
