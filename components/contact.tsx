'use client'

import { MapPin, Phone, Mail, Instagram, Facebook, Send } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-primary/3 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Have questions? We'd love to hear from you. Send us a message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="animate-slide-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-secondary/80 border-border text-foreground placeholder:text-foreground/40"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full bg-secondary/80 border-border text-foreground placeholder:text-foreground/40"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your cricket goals..."
                  className="w-full bg-secondary/80 border-border text-foreground placeholder:text-foreground/40 min-h-32"
                  required
                />
              </div>

              <Button className="w-full bg-accent hover:bg-accent/90 text-primary font-bold group">
                <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="animate-slide-right space-y-8">
            {/* Location */}
            <div className="p-6 bg-secondary/80 border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-md hover:shadow-accent/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Location</h3>
                  <p className="text-foreground/70 leading-relaxed">
                    Ayub Park Sports Complex<br />
                    Rawalpindi, Pakistan<br />
                    46100
                  </p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 bg-secondary/80 border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-md hover:shadow-accent/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Phone</h3>
                  <p className="text-foreground/70">
                    <a href="tel:+923319016266" className="hover:text-accent transition-colors">
                      +92 331 9016266
                    </a>
                  </p>
                  <p className="text-sm text-foreground/50 mt-1">Available during training hours</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="p-6 bg-secondary/80 border border-border rounded-xl hover:border-accent transition-all duration-300 hover:shadow-md hover:shadow-accent/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-3">Follow Us</h3>
                  <div className="flex gap-3">
                    <a
                      href="https://www.instagram.com/info.nqca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5 text-accent" />
                    </a>
                    <a
                      href="https://www.facebook.com/profile.php?id=61588057646908"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center hover:bg-accent/20 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5 text-accent" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
