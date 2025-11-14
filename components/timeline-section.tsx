'use client'

import { useEffect, useRef, useState } from 'react'

interface TimelineItem {
  year: string
  period?: string
  title: string
  institution: string
  location: string
  description: string
  achievements: string[]
  skills?: string[]
}

const timelineData: TimelineItem[] = [
  {
    year: '2025–2026',
    title: 'Master Degree in Data Engineering and Web Technologies',
    institution: 'University of Setif 1',
    location: 'Setif, Algeria',
    description: 'Advanced studies in data engineering, modern web technologies, and intelligent systems.',
    achievements: [
      'Machine Learning & Deep Learning',
      'DevOps',
      'Full-stack websites & applications',
      'Docker',
      'Oracle',
      'Kali Linux',
      'Blender'
    ]
  },
  {
    year: '2021–2024',
    title: 'Bachelor Degree in Computer Science',
    institution: 'University of Setif 1',
    location: 'Setif, Algeria',
    description: 'Computer science fundamentals with strong focus on software development and best practices.',
    achievements: [
      'Increased user engagement by 40% with UI/UX redesigns',
      'Team development experience',
      'SOLID best practices',
      'Implemented design system used across 6+ projects'
    ],
    skills: ['React', 'HTML', 'CSS', 'JavaScript', 'Java', 'Python', 'MySQL', 'PHP', 'C++', 'Figma']
  },
  {
    year: '2022',
    period: 'Internship',
    title: 'Frontend Developer',
    institution: 'El Khawarizmi',
    location: 'Setif, Algeria',
    description: 'Created responsive client websites & web apps with modern technologies.',
    achievements: [
      'Web design',
      'Backend overview',
      'Full-stack photography website'
    ],
    skills: ['JavaScript', 'HTML', 'CSS', 'Figma', 'PHP']
  }
]

export function TimelineSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = itemRefs.current.map((item, index) => {
      return new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => [...new Set([...prev, index])])
          }
        },
        { threshold: 0.1 }
      )
    })

    itemRefs.current.forEach((item, index) => {
      if (item) observers[index].observe(item)
    })

    return () => observers.forEach(observer => observer.disconnect())
  }, [])

  return (
    <section id="career" ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-soft-pink/5 to-ice-blue/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">Career & Education</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-transparent -translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <div
                key={index}
                ref={el => { itemRefs.current[index] = el }}
                className={`relative transition-all duration-700 ${
                  visibleItems.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className={`md:grid md:grid-cols-2 md:gap-8 ${index % 2 === 0 ? 'md:[direction:rtl]' : ''}`}>
                  {/* Timeline dot */}
                  <div className="hidden md:flex md:justify-center">
                    <div className="absolute left-1/2 top-0 w-4 h-4 bg-white border-4 border-primary rounded-full -translate-x-1/2 shadow-lg" />
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 0 ? 'md:[direction:ltr]' : ''} p-6 rounded-2xl border-2 border-primary/20 bg-white/50 backdrop-blur-sm hover:border-primary hover:bg-white/80 transition-all group cursor-pointer`}>
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-sm font-semibold text-primary mb-2">
                          {item.period || item.year}
                        </div>
                        <h3 className="text-2xl font-bold text-foreground mb-1">{item.title}</h3>
                      </div>
                    </div>

                    <p className="text-foreground/70 font-medium mb-1">{item.institution}</p>
                    <p className="text-sm text-foreground/50 mb-3">{item.location}</p>

                    <p className="text-foreground/70 mb-4 leading-relaxed">{item.description}</p>

                    {/* Achievements */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-foreground/80 mb-2">Key Achievements:</h4>
                      <ul className="space-y-1">
                        {item.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-foreground/60 flex items-start gap-2">
                            <span className="text-primary/60 mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    {item.skills && (
                      <div className="flex flex-wrap gap-2">
                        {item.skills.map((skill, i) => (
                          <span key={i} className="text-xs px-2 py-1 rounded bg-primary/10 text-primary font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
