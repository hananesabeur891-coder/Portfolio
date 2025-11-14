'use client'

import { useState, useRef, useEffect } from 'react'
import { Mail, Linkedin, Github, Figma, MessageCircle } from 'lucide-react'

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ firstName: '', lastName: '', email: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const socialLinks = [
    { icon: Mail, label: 'Email', href: 'mailto:hello@hanane.dev' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Github, label: 'GitHub', href: 'https://github.com' },
    { icon: Figma, label: 'Figma', href: 'https://figma.com' },
  ]

  return (
    <section id="contact" ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-soft-pink/5 to-ice-blue/5">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-2">Let's Connect</h2>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4" />
          <p className="text-lg text-foreground/60">
            Have a project in mind? Let's create something beautiful together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Contact form */}
          <form onSubmit={handleSubmit} className={`space-y-4 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground/70 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Hanane"
                  className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 bg-white/50 focus:border-primary focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/70 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Sabeur"
                  className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 bg-white/50 focus:border-primary focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="hello@example.com"
                className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 bg-white/50 focus:border-primary focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                className="w-full px-4 py-3 rounded-lg border-2 border-primary/20 bg-white/50 focus:border-primary focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-1"
            >
              {submitted ? '✨ Message Sent!' : 'Send Message'}
            </button>
          </form>

          {/* Contact info */}
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="space-y-8">
              {/* Direct contact */}
              <div className="p-6 rounded-2xl border-2 border-primary/20 bg-white/50 backdrop-blur-sm">
                <h3 className="text-lg font-bold text-foreground mb-2">Quick Contact</h3>
                <p className="text-foreground/70 mb-4">
                  Prefer to reach out directly? I'm here for any inquiries or collaborations.
                </p>
                <a href="mailto:hello@hanane.dev" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                  <Mail size={20} />
                  hello@hanane.dev
                </a>
              </div>

              {/* Social links */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-foreground">Follow My Work</h3>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((link, i) => {
                    const Icon = link.icon
                    return (
                      <a
                        key={i}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 rounded-lg border-2 border-primary/20 bg-white/50 hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-2 font-medium text-foreground/70 hover:text-foreground"
                      >
                        <Icon size={20} />
                        <span className="hidden sm:inline">{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
