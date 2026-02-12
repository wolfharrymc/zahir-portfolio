'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg">
            Z
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-foreground">Zahir Uddin</span>
            <span className="text-xs text-muted-foreground">Graphic Designer</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
            About
          </Link>
          <Link href="#skills" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
            Skills
          </Link>
          <Link href="#projects" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
            Projects
          </Link>
          <Link href="#contact" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
            Contact
          </Link>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden">
            <div className="flex flex-col p-4 gap-4">
              <Link href="#about" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
                About
              </Link>
              <Link href="#skills" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
                Skills
              </Link>
              <Link
                href="#projects"
                className="text-foreground hover:text-accent transition-colors text-sm font-medium"
              >
                Projects
              </Link>
              <Link href="#contact" className="text-foreground hover:text-accent transition-colors text-sm font-medium">
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
