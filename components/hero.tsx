'use client'

import Image from 'next/image'
import { Button } from './ui/button'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-background overflow-hidden pt-20 md:pt-0">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="animate-slide-left">
          <h1 className="text-5xl md:text-6xl font-bold text-balance mb-6 leading-tight">
            <span className="text-accent">Elevate</span> Your Cricket Game
          </h1>
          <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
            Professional coaching and mentorship from Ex-Pakistan Test cricketer Naved Ashraf Qureshi. 
            Grooming young talent for a brighter future in cricket.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary font-bold text-base">
              Join Training
            </Button>
            <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10 font-bold text-base">
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div className="animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="text-3xl font-bold text-accent">100+</div>
              <p className="text-sm text-foreground/60">Students Trained</p>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <div className="text-3xl font-bold text-accent">15+</div>
              <p className="text-sm text-foreground/60">Years Experience</p>
            </div>
            <div className="animate-scale-in" style={{ animationDelay: '0.6s' }}>
              <div className="text-3xl font-bold text-accent">25+</div>
              <p className="text-sm text-foreground/60">Professional Players</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative animate-slide-right">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden border-2 border-accent/20 shadow-lg">
            <Image
              src="/cricket-training.jpg"
              alt="Cricket player in action"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"></div>
          </div>
          
          {/* Floating Badge */}
          <div className="absolute bottom-8 right-8 bg-white p-4 rounded-lg backdrop-blur-sm border border-accent/20 shadow-lg animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="text-sm font-semibold text-accent">Expert Training</div>
            <p className="text-xs text-foreground/70">Led by Naved Ashraf Qureshi</p>
          </div>
        </div>
      </div>
    </section>
  )
}
