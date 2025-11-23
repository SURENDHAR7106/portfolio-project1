"use client"

import type React from "react"

import { useState } from "react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-foreground/5">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-balance mb-4">
          <span className="text-accent">Get In Touch</span>
        </h2>
        <p className="text-foreground/60 mb-12 text-lg">
          Have a question or want to collaborate? Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Email</h3>
              <a
                href="mailto:rsurendhar553@gmail.com"
                className="text-foreground hover:text-accent transition-colors text-lg"
              >
                rsurendhar553@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2">Phone</h3>
              <a href="tel:9080676501" className="text-foreground hover:text-accent transition-colors text-lg">
                +91 9080676501
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-accent/20 rounded text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-background border border-accent/20 rounded text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 bg-background border border-accent/20 rounded text-foreground placeholder-foreground/40 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-accent text-background font-semibold rounded hover:bg-accent/90 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
