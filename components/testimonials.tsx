'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ahmed Khan',
    role: 'Professional Cricketer',
    image: '/avatar-1.jpg',
    content: 'NQCA transformed my game completely. The professional coaching and mentorship from Naved sir were instrumental in my career growth.',
    rating: 5,
  },
  {
    name: 'Fatima Ali',
    role: 'National Team Player',
    image: '/avatar-2.jpg',
    content: 'The training facilities and personalized coaching at NQCA are world-class. I highly recommend this academy to any aspiring cricketer.',
    rating: 5,
  },
  {
    name: 'Hassan Malik',
    role: 'Domestic Player',
    image: '/avatar-3.jpg',
    content: 'Best decision of my life joining NQCA. The focus on both technical and mental aspects of the game really sets this academy apart.',
    rating: 5,
  },
  {
    name: 'Zainab Sheikh',
    role: 'Cricket Enthusiast',
    image: '/avatar-4.jpg',
    content: 'As a beginner, I felt nervous but the coaches at NQCA made me feel welcome and helped me build a strong foundation in cricket.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>
      <div className="absolute top-0 left-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Success <span className="text-accent">Stories</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Hear from our students and players about their journey with NQCA
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-secondary/80 border border-border rounded-xl hover:border-accent transition-all duration-300 animate-slide-up hover:shadow-md hover:shadow-accent/30"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground/80 mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-accent">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-accent">{testimonial.name}</h4>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-12 animate-scale-in">
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">4.9/5</div>
            <p className="text-foreground/70">Average Rating</p>
          </div>
          <div className="h-12 w-px bg-border"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">100+</div>
            <p className="text-foreground/70">Success Stories</p>
          </div>
          <div className="h-12 w-px bg-border"></div>
          <div className="text-center">
            <div className="text-4xl font-bold text-accent mb-2">25+</div>
            <p className="text-foreground/70">Pro Players</p>
          </div>
        </div>
      </div>
    </section>
  )
}
