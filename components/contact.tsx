'use client'

import React from "react"

import Link from 'next/link'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const mailtoLink = `mailto:zahiruddin2026@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(
      formData.name
    )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`
    window.location.href = mailtoLink
  }

  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-8 light">
      <div className="max-w-2xl mx-auto">
        <div className="bg-[#e6e6e6] rounded-2xl p-8 md:p-10 shadow-2xl border border-[#1f2933]">
          <h2 className="text-3xl md:text-4xl font-bold text-[#000000] mb-2">Get In Touch</h2>
          <p className="text-[#000000] mb-8">Have a project, idea, or question? Let's talk and create something amazing together.</p>

          <form onSubmit={handleSubmit} className="space-y-6 mb-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-[#000000] mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-[#ffffff] border border-[#cacaca] text-[#000000] placeholder-[#141414] focus:outline-none focus:border-[#001e2b] focus:ring-1 focus:ring-[#002b3d] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-[#000000] mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 rounded-lg bg-[#ffffff] border border-[#b8b8b8] text-[#000000] placeholder-[#000000] focus:outline-none focus:border-[#001720] focus:ring-1 focus:ring-[#001924] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-[#000000] mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-2 rounded-lg bg-[#ffffff] border border-[#c9c9c9] text-[#000000] placeholder-[#030303] focus:outline-none focus:border-[#04141b] focus:ring-1 focus:ring-[#04131a] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#38bdf8] to-[#22d3ee] hover:shadow-lg hover:from-[#0ea5e9] hover:to-[#06b6d4] text-[#020617] font-semibold rounded-lg transition-all transform hover:scale-105"
            >
              Send Message
            </button>
          </form>

          <div className="pt-8 border-t border-[#c7c7c7] space-y-3 text-sm">
            <div className="flex items-center gap-2 text-[#000000]">
              <span className="text-[#38bdf8]">✉️</span>
              Email: <a href="mailto:zahiruddin2026@gmail.com" className="text-[#38bdf8] hover:text-[#0ea5e9]">zahiruddin2026@gmail.com</a>
            </div>
            <div className="flex items-center gap-2 text-[#000000]">
              <span className="text-[#38bdf8]">📍</span>
              Baldia Town, Karachi, Pakistan
            </div>
            <div className="flex items-center gap-2 text-[#000000]">
              <span className="text-[#38bdf8]">💼</span>
              <a href="https://linkedin.com/in/muhammad-zahir-uddin-72a5b8353" target="_blank" rel="noopener noreferrer" className="text-[#38bdf8] hover:text-[#0ea5e9]">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
