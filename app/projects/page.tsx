'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatedNav } from '@/components/animated-nav'

interface ProjectItem {
  id: number
  title: string
  category: 'web' | '3d' | 'video'
  image: string
  description: string
  details: string
}

const allProjects: ProjectItem[] = [
  // 3D Projects
  {
    id: 1,
    title: 'Digital Universe',
    category: '3d',
    image: '/3d-space-scene-universe.jpg',
    description: 'Interactive 3D environment',
    details: 'A sprawling 3D universe created in Blender showcasing advanced particle systems, realistic lighting, and complex geometry.'
  },
  {
    id: 2,
    title: 'Product Showcase',
    category: '3d',
    image: '/3d-product-render-luxury.jpg',
    description: 'Premium product visualization',
    details: 'High-fidelity 3D product rendering with ray tracing, material studies, and professional studio lighting setup.'
  },
  {
    id: 3,
    title: 'Architectural Dream',
    category: '3d',
    image: '/3d-architecture-modern-interior.jpg',
    description: 'Architectural visualization',
    details: 'Interior design visualization with realistic materials, lighting effects, and spatial composition.'
  },

  // Video Projects
  {
    id: 4,
    title: 'Brand Story',
    category: 'video',
    image: '/video-production-cinematic-color.jpg',
    description: 'Cinematic brand narrative',
    details: 'Professional brand story video with smooth transitions, color grading, and dynamic motion graphics.'
  },
  {
    id: 5,
    title: 'Motion Graphics Reel',
    category: 'video',
    image: '/motion-graphics-animated-text.jpg',
    description: 'Dynamic motion design',
    details: 'Animated motion graphics compilation featuring kinetic typography, transitions, and visual effects.'
  },
  {
    id: 6,
    title: 'Promotional Campaign',
    category: 'video',
    image: '/video-advertisement-vibrant.jpg',
    description: 'Marketing video campaign',
    details: 'High-energy promotional video with compelling narrative, fast cuts, and engaging visual storytelling.'
  },

  // Web Projects
  {
    id: 7,
    title: 'E-Commerce Platform',
    category: 'web',
    image: '/modern-ecommerce-website.png',
    description: 'Full-stack shopping experience',
    details: 'Responsive e-commerce platform with smooth animations, intuitive navigation, and modern glassmorphism design.'
  },
  {
    id: 8,
    title: 'SaaS Dashboard',
    category: 'web',
    image: '/web-dashboard-analytics-interface.jpg',
    description: 'Data visualization interface',
    details: 'Interactive SaaS dashboard with real-time data visualization, smooth animations, and user-friendly interface.'
  },
  {
    id: 9,
    title: 'Creative Portfolio',
    category: 'web',
    image: '/portfolio-website-creative-design.jpg',
    description: 'Artist portfolio site',
    details: 'Stunning portfolio website showcasing creative work with immersive animations and elegant typography.'
  }
]

const categories = [
  { id: '3d', label: '3D Projects', color: 'from-primary to-accent' },
  { id: 'video', label: 'Video Projects', color: 'from-accent to-glam-pink' },
  { id: 'web', label: 'Web Projects', color: 'from-blue-teal to-sky-pastel' }
]

export default function ProjectsPage() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category') || '3d'
  
  const [selectedCategory, setSelectedCategory] = useState<'3d' | 'video' | 'web'>(initialCategory as any)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredProjects = allProjects.filter(p => p.category === selectedCategory)

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredProjects.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === filteredProjects.length - 1 ? 0 : prev + 1))
  }

  const currentProject = filteredProjects[currentIndex]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-soft-pink/10 to-ice-blue/10">
      <AnimatedNav />

      <div className="pt-20 px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Projects</h1>
            <p className="text-lg text-foreground/60">Explore my work across 3D, video, and web development</p>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as '3d' | 'video' | 'web')
                  setCurrentIndex(0)
                }}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? `bg-gradient-to-r ${cat.color} text-white shadow-lg`
                    : 'bg-white/50 backdrop-blur-sm text-foreground border-2 border-primary/20 hover:border-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Carousel */}
          <div className="relative">
            {currentProject && (
              <div className="grid md:grid-cols-2 gap-8 items-center animate-fade-in-up">
                {/* Image */}
                <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden border-2 border-primary/20">
                  <img
                    src={currentProject.image || "/placeholder.svg"}
                    alt={currentProject.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
                </div>

                {/* Content */}
                <div>
                  <div className="mb-4">
                    <span className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-sm font-semibold text-primary mb-4">
                      {filteredProjects.length > 1 ? `${currentIndex + 1} / ${filteredProjects.length}` : ''}
                    </span>
                    <h2 className="text-4xl sm:text-5xl font-bold mb-3">{currentProject.title}</h2>
                    <p className="text-lg text-foreground/60 mb-6">{currentProject.description}</p>
                  </div>

                  <p className="text-foreground/70 mb-8 leading-relaxed text-lg">
                    {currentProject.details}
                  </p>

                  {/* Navigation */}
                  {filteredProjects.length > 1 && (
                    <div className="flex items-center gap-4">
                      <button
                        onClick={handlePrevious}
                        className="p-3 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border-2 border-primary/20 hover:border-primary hover:bg-primary/20 transition-all"
                        aria-label="Previous project"
                      >
                        <ChevronLeft size={24} className="text-primary" />
                      </button>

                      <div className="flex-1 h-1 bg-gradient-to-r from-primary via-accent to-transparent rounded-full" />

                      <button
                        onClick={handleNext}
                        className="p-3 rounded-full bg-gradient-to-r from-accent/10 to-glam-pink/10 border-2 border-accent/20 hover:border-accent hover:bg-accent/20 transition-all"
                        aria-label="Next project"
                      >
                        <ChevronRight size={24} className="text-accent" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Thumbnails */}
            {filteredProjects.length > 1 && (
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-12">
                {filteredProjects.map((project, index) => (
                  <button
                    key={project.id}
                    onClick={() => setCurrentIndex(index)}
                    className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      currentIndex === index
                        ? 'border-primary ring-2 ring-primary/30'
                        : 'border-primary/20 hover:border-primary'
                    }`}
                  >
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
