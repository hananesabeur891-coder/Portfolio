'use client'

import { useEffect, useRef, useState } from 'react'

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className={`relative h-96 md:h-full transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-2xl" />
            <div className="relative h-full rounded-2xl overflow-hidden border-2 border-primary/20 backdrop-blur-sm">
              <img 
                src="/creative-developer-woman-workspace.jpg"
                alt="Hanane Sabeur"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              {/* Floating accent */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-gradient-to-br from-elegant-pink to-glam-pink rounded-lg blur-xl opacity-60" />
            </div>
          </div>

          {/* Content side */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="mb-6">
              <h2 className="text-4xl sm:text-5xl font-bold mb-2">About Me</h2>
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>

            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              I'm a passionate creative developer based in Setif, Algeria, specializing in modern web development, UI/UX design, and visual storytelling through motion graphics and video production.
            </p>

            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              My journey combines technical expertise with artistic vision, creating experiences that are not just functional, but beautiful and engaging. I believe the best digital products emerge from the intersection of thoughtful design and robust engineering.
            </p>

            <div className="grid grid-cols-2 gap-4 my-8">
              <div className="p-4 rounded-lg bg-soft-pink/30 border border-primary/20 hover:border-primary hover:bg-soft-pink/40 transition-all cursor-pointer">
                <div className="text-2xl font-bold text-primary mb-1">6+</div>
                <div className="text-sm text-foreground/70">Projects Completed</div>
              </div>
              <div className="p-4 rounded-lg bg-ice-blue/30 border border-blue-teal/20 hover:border-blue-teal hover:bg-ice-blue/40 transition-all cursor-pointer">
                <div className="text-2xl font-bold text-blue-teal mb-1">40%</div>
                <div className="text-sm text-foreground/70">Engagement Increase</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {['Creative', 'Detail-Oriented', 'Innovative', 'Collaborative'].map((trait, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-muted text-foreground/70 text-sm font-medium border border-primary/20">
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
