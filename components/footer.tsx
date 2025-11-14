'use client'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-r from-foreground/5 to-primary/5 border-t border-primary/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-sm">
                HS
              </div>
              <span className="font-bold text-lg">Hanane Sabeur</span>
            </div>
            <p className="text-foreground/60 text-sm">Creative Developer & Designer</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['About', 'Projects', 'Skills', 'Contact'].map((link, i) => (
                <a
                  key={i}
                  href={`#${link.toLowerCase()}`}
                  className="text-foreground/60 hover:text-foreground transition-colors text-sm"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Get In Touch</h4>
            <a href="mailto:hello@hanane.dev" className="text-primary hover:text-accent transition-colors text-sm">
              hello@hanane.dev
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/10">
          <p className="text-center text-foreground/50 text-sm">
            © {currentYear} Hanane Sabeur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
