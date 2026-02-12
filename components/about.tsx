'use client'

import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            About <span className="text-accent">NQCA</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Transforming cricket talent through professional coaching and mentorship
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="animate-slide-left">
            <div className="relative w-full rounded-2xl overflow-hidden border-2 border-accent/20 shadow-lg">
              <Image
                src="/cricket-field.jpg"
                alt="NQCA Academy"
                width={500}
                height={500}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slide-right">
            <h3 className="text-3xl font-bold mb-6">Professional Cricket Excellence</h3>
            
            <p className="text-foreground/80 mb-6 leading-relaxed">
              NQCA, led by <span className="text-accent font-semibold">Ex-Pakistan Test cricketer Naved Ashraf Qureshi</span>, 
              is dedicated to discovering and developing young cricket talent. Our academy combines international standard coaching 
              with personalized mentorship to groom the next generation of cricket professionals.
            </p>

            <p className="text-foreground/80 mb-8 leading-relaxed">
              Located at the prestigious Ayub Park Sports Complex in Rawalpindi, we provide comprehensive training programs designed 
              to develop technical skills, tactical understanding, and mental resilience in our players.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { title: 'Expert Coaching', desc: 'Training from international standard coaches' },
                { title: 'Modern Facilities', desc: 'World-class training grounds and equipment' },
                { title: 'Personalized Training', desc: 'Tailored programs for individual development' },
                { title: 'Career Guidance', desc: 'Professional pathway development and support' },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex gap-4 p-4 bg-secondary/80 rounded-lg border border-border animate-scale-in hover:border-accent transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-1 bg-accent rounded-full"></div>
                  <div>
                    <h4 className="font-semibold text-accent mb-1">{item.title}</h4>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
