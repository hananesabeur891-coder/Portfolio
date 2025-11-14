'use client'

import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-soft-pink/30 to-ice-blue/20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-soft-pink/40 rounded-full filter blur-3xl opacity-70 animate-float-slow" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-ice-blue/30 rounded-full filter blur-3xl opacity-50 animate-float" />
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-elegant-pink/20 rounded-full filter blur-3xl opacity-60 -translate-x-1/2 animate-float-slow" />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 animate-blur-in">
          
          {/* Text Content - Left Side */}
          <div className="flex-1 text-center md:text-left">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md border border-primary/20 mb-6 hover:bg-white/70 transition-all">
              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse" />
              <span className="text-sm font-medium text-foreground/80">Welcome to my digital space</span>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-blue-teal bg-clip-text text-transparent">
                Hanane Sabeur
              </span>
              <br />
              <span className="text-foreground/80">Creative Developer</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mb-8 leading-relaxed">
              I craft beautiful, interactive digital experiences through web development, graphic design, and cinematic video production. Passionate about blending creativity with code.
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-12">
              {['Web Development', 'UI/UX Design', 'Video Production', '3D Art'].map((specialty, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-full border border-primary/30 bg-white/50 backdrop-blur-sm text-sm font-medium text-foreground hover:border-primary hover:bg-white/70 transition-all animate-scale-in"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {specialty}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center">
              <a
                href="#projects"
                className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-full hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1 flex items-center gap-2"
              >
                View My Work
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary/5 transition-all duration-300"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Profile Image - Right Side */}
          <div className="flex-shrink-0 animate-scale-in">
            <div className="relative">
              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur-2xl animate-pulse" />
              
              {/* Image container */}
              <div className="relative w-64 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[28rem] rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
                <Image
                  src="/profile.jpg"
                  alt="Hanane Sabeur"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}