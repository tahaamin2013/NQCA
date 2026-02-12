'use client'

import { GraduationCap, Users, Target, Trophy, Zap, BookOpen } from 'lucide-react'

const services = [
  {
    icon: GraduationCap,
    title: 'Coaching Programs',
    description: 'Comprehensive coaching programs for all age groups and skill levels',
  },
  {
    icon: Users,
    title: 'Group Training',
    description: 'Small group sessions for personalized attention and skill development',
  },
  {
    icon: Target,
    title: 'Technique Coaching',
    description: 'Master batting, bowling, and fielding techniques from experts',
  },
  {
    icon: Trophy,
    title: 'Tournament Preparation',
    description: 'Specialized preparation for competitive cricket tournaments',
  },
  {
    icon: Zap,
    title: 'Fitness Training',
    description: 'Professional fitness and conditioning programs for athletes',
  },
  {
    icon: BookOpen,
    title: 'Mental Training',
    description: 'Develop mental resilience and game intelligence',
  },
]

export default function Services() {
  return (
    <section id="services" className="w-full py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Comprehensive cricket training and development programs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-8 bg-secondary/80 border border-border rounded-xl hover:border-accent transition-all duration-300 animate-scale-in hover:shadow-md hover:shadow-accent/30 cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 inline-block p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-foreground/70 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Hover effect underline */}
                <div className="mt-4 w-0 h-1 bg-accent rounded-full group-hover:w-12 transition-all duration-300"></div>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 md:p-12 bg-gradient-to-r from-primary/10 to-accent/5 border border-accent/30 rounded-2xl text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Cricket Journey?</h3>
          <p className="text-foreground/70 mb-6 max-w-xl mx-auto">
            Join NQCA and train under international standard coaches. Develop your skills and chase your cricket dreams.
          </p>
          <button className="px-8 py-3 bg-accent hover:bg-accent/90 text-primary font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/50">
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  )
}
