'use client'

import Link from 'next/link'
import { Instagram, Facebook, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="w-full bg-secondary/50 border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-bold text-primary">
                NQCA
              </div>
              <span className="font-bold text-lg">NQCA</span>
            </div>
            <p className="text-sm text-foreground/70">
              Professional cricket coaching and mentorship led by Ex-Pakistan Test cricketer Naved Ashraf Qureshi.
            </p>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h4 className="font-bold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-foreground/70 hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="text-foreground/70 hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-foreground/70 hover:text-accent transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="text-foreground/70 hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h4 className="font-bold mb-4 text-accent flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Location
            </h4>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Ayub Park Sports Complex<br />
              Rawalpindi<br />
              Pakistan 46100
            </p>
          </div>

          {/* Contact & Social */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h4 className="font-bold mb-4 text-accent flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Contact
            </h4>
            <p className="text-sm text-foreground/70 mb-4">
              <a href="tel:+923319016266" className="hover:text-accent transition-colors">
                +92 331 9016266
              </a>
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/info.nqca/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-accent" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61588057646908"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 text-accent" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-border mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            &copy; {new Date().getFullYear()} NQCA. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-foreground/60 hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-foreground/60 hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
