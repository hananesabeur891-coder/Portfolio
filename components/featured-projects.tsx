'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface Project {
  id: number
  title: string
  category: string
  description: string
  image: string
  tags: string[]
  href: string
}

const featuredProjects: Project[] = [
  {
    id: 1,
    title: '3D Brand Experience',
    category: '3D Art & Animation',
    description: 'Immersive Blender 3D environment showcasing product visualization with advanced rendering techniques and realistic lighting.',
    image: '/3d-render-modern-design.jpg',
    tags: ['Blender', '3D', 'Rendering'],
    href: '/projects?category=3d'
  },
  {
    id: 2,
    title: 'Cinematic Motion Graphics',
    category: 'Video Production',
    description: 'Dynamic video montage combining cinematic edits, motion graphics, and sound design for premium brand storytelling.',
    image: '/video-production-colorful-motion.jpg',
    tags: ['Video', 'Motion Design', 'Editing'],
    href: '/projects?category=video'
  },
  {
    id: 3,
    title: 'Interactive Web Platform',
    category: 'Web Development',
    description: 'Full-stack responsive website with smooth animations, glassmorphism UI, and optimized performance built with React.',
    image: '/modern-web-design-interface.jpg',
    tags: ['React', 'Web Design', 'Animation'],
    href: '/projects?category=web'
  }
]

export function FeaturedProjects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards(prev => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.1 }
      )
    })

    cardRefs.current.forEach((card, index) => {
      if (card) observers[index].observe(card)
    })

    return () => observers.forEach(observer => observer.disconnect())
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">Featured Projects</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4" />
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            A selection of my recent work across 3D art, video production, and web development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <div
              key={project.id}
              ref={el => { cardRefs.current[index] = el }}
              className={`group relative transition-all duration-700 ${
                visibleCards.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Card container */}
              <div className="relative h-96 rounded-2xl overflow-hidden border-2 border-primary/20 hover:border-primary transition-all cursor-pointer">
                {/* Image */}
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/90 text-sm mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg transition-all w-fit"
                  >
                    View Project
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Floating accent */}
                {hoveredId === project.id && (
                  <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-elegant-pink/40 to-glam-pink/40 rounded-lg blur-xl animate-pulse" />
                )}
              </div>

              {/* Category badge */}
              <div className="mt-4 inline-block px-3 py-1 rounded-full bg-muted text-foreground/70 text-xs font-medium">
                {project.category}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/5 hover:shadow-lg transition-all group"
          >
            View All Projects
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
