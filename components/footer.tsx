'use client'

import Link from 'next/link'

export default function Footer() {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/muhammad-zahir-uddin-72a5b8353',
      icon: 'in',
    },
    {
      name: 'Email',
      url: 'mailto:zahiruddin2026@gmail.com',
      icon: '✉️',
    },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-foreground text-background border-t border-border">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-bold text-lg mb-4">Zahir Uddin</h3>
            <p className="text-background/80 text-sm leading-relaxed">
              Creative graphic designer crafting modern, user-friendly designs that support brands and drive digital
              growth.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="#about" className="text-background/80 hover:text-background transition-colors text-sm block">
                About
              </Link>
              <Link href="#skills" className="text-background/80 hover:text-background transition-colors text-sm block">
                Skills
              </Link>
              <Link href="#projects" className="text-background/80 hover:text-background transition-colors text-sm block">
                Projects
              </Link>
              <Link href="#contact" className="text-background/80 hover:text-background transition-colors text-sm block">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Connect</h3>
            <div className="space-y-2">
              {socialLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/80 hover:text-background transition-colors text-sm block"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/60 text-sm">
              © {currentYear} Zahir Uddin. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-background/60 hover:text-background transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="#" className="text-background/60 hover:text-background transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
