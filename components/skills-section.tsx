'use client'

import { useEffect, useRef, useState } from 'react'

interface SkillCategory {
  name: string
  skills: string[]
  color: string
}

const skillsData: SkillCategory[] = [
  {
    name: 'Frontend Development',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'TypeScript', 'Tailwind CSS'],
    color: 'from-primary to-accent'
  },
  {
    name: 'Backend & Databases',
    skills: ['Node.js', 'Python', 'PHP', 'MySQL', 'Oracle', 'Firebase'],
    color: 'from-accent to-glam-pink'
  },
  {
    name: 'Design & Creative',
    skills: ['Figma', 'Adobe Suite', 'UI/UX Design', 'Branding', 'Motion Design'],
    color: 'from-blue-teal to-sky-pastel'
  },
  {
    name: 'Creative Tools',
    skills: ['Blender', 'Video Editing', 'After Effects', 'Kali Linux', 'Docker'],
    color: 'from-elegant-pink to-vintage-rose'
  }
]

export function SkillsSection() {
  const [visibleCategories, setVisibleCategories] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)
  const categoryRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = categoryRefs.current.map((category, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCategories(prev => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.1 }
      )
    })

    categoryRefs.current.forEach((category, index) => {
      if (category) observers[index].observe(category)
    })

    return () => observers.forEach(observer => observer.disconnect())
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">Skills & Technologies</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4" />
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            A comprehensive toolkit of modern technologies and creative skills
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              ref={el => { categoryRefs.current[index] = el }}
              className={`transition-all duration-700 ${
                visibleCategories.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`p-6 rounded-2xl border-2 border-primary/20 bg-white/50 backdrop-blur-sm hover:border-primary hover:bg-white/70 transition-all group cursor-pointer`}>
                {/* Title with gradient */}
                <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${category.color} bg-clip-text text-transparent mb-4 font-bold`}>
                  {category.name}
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, i) => (
                    <div
                      key={i}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 text-foreground/70 font-medium text-sm hover:border-primary hover:bg-primary/10 transition-all text-center"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {[
            { label: 'Years Experience', value: '3+' },
            { label: 'Projects Delivered', value: '6+' },
            { label: 'Design Systems', value: 'Advanced' }
          ].map((stat, i) => (
            <div key={i} className="p-6 text-center rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-soft-pink/30 to-ice-blue/30 hover:border-primary transition-all">
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-foreground/70 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
