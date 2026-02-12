'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div>
            <span className="text-accent text-sm font-semibold tracking-wide uppercase">Welcome</span>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight mt-2 text-balance">
              Zahir Uddin
            </h1>
            <p className="text-2xl text-muted-foreground mt-2 font-light">Creative Graphic Designer</p>
          </div>

          <p className="text-lg text-foreground leading-relaxed text-balance">
            I'm a creative and motivated graphic designer with expertise in web design, UI/UX design, branding, logo
            design, and video editing. I specialize in creating modern, user-friendly, and visually engaging designs
            that support branding and digital growth.
          </p>

          <p className="text-base text-muted-foreground leading-relaxed">
            Based in Karachi, Pakistan. Available for freelance projects and collaborations. Committed to delivering
            high-quality work on time.
          </p>

          <div className="flex gap-4 pt-4">
            <Link
              href="#contact"
              className="px-8 py-3 bg-accent hover:bg-accent/90 text-white font-medium rounded-lg transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              href="https://linkedin.com/in/muhammad-zahir-uddin-72a5b8353"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background font-medium rounded-lg transition-colors"
            >
              LinkedIn Profile
            </Link>
          </div>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-80 h-96 rounded-2xl overflow-hidden shadow-lg border-2 border-accent/20">
            <Image
              src="/profile.jpg"
              alt="Zahir Uddin - Graphic Designer"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
