import { Link, useLocation } from 'react-router-dom'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { navItems, siteConfig } from '@/lib/constants'
import { cn } from '@/lib/utils'
import LinkedinIcon from '@/components/ui/LinkedinIcon'
import { Mail, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const scrollY = useScrollPosition()
  const location = useLocation()
  const isScrolled = scrollY > 80
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <nav
        className={cn(
          'mx-auto flex items-center justify-between px-6 py-3 transition-all duration-300',
          isScrolled ? 'glass-strong mt-3 w-[calc(100%-1.5rem)] max-w-6xl rounded-full' : 'max-w-7xl bg-transparent',
        )}
      >
        <Link to="/" className="flex items-center gap-2 no-underline">
          <img src="/logo.svg" alt="" className="h-6 w-6" />
          <span className="whitespace-nowrap text-lg font-bold text-text-primary">{siteConfig.name}</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'text-sm font-medium transition-colors no-underline',
                location.pathname === item.href
                  ? 'text-accent-strong'
                  : 'text-text-secondary hover:text-text-primary',
              )}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex items-center">
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center text-text-secondary hover:text-accent-strong"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email ${siteConfig.email}`}
              className="flex h-11 w-11 items-center justify-center text-text-secondary hover:text-accent-strong"
            >
              <Mail size={18} />
            </a>
          </div>
          {siteConfig.resumeUrl && (
            <a
              href={siteConfig.resumeUrl}
              className="inline-flex min-h-11 items-center rounded-full bg-accent-strong px-5 text-sm font-semibold text-white no-underline hover:bg-accent-strong-hover"
            >
              Resume
            </a>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="flex h-11 w-11 items-center justify-center text-text-primary lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="glass-strong !bg-surface mx-4 mt-2 rounded-2xl p-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center text-base font-medium text-text-secondary no-underline hover:text-text-primary"
              >
                {item.name}
              </Link>
            ))}
            <div className="flex items-center">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center text-text-secondary hover:text-accent-strong"
              >
                <LinkedinIcon />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label={`Email ${siteConfig.email}`}
                className="flex h-11 w-11 items-center justify-center text-text-secondary hover:text-accent-strong"
              >
                <Mail size={18} />
              </a>
            </div>
            {siteConfig.resumeUrl && (
              <a
                href={siteConfig.resumeUrl}
                className="inline-flex min-h-11 items-center rounded-full bg-accent-strong px-5 text-sm font-semibold text-white no-underline hover:bg-accent-strong-hover"
              >
                Resume
              </a>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
