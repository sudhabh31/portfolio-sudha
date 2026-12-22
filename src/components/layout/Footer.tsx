import { Link } from 'react-router-dom'
import { siteConfig, navItems } from '@/lib/constants'
import { ArrowUpRight, Mail } from 'lucide-react'
import LinkedinIcon from '@/components/ui/LinkedinIcon'
import { useContactModal } from '@/lib/ContactContext'

const socialLinks = [
  { icon: LinkedinIcon, href: siteConfig.links.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${siteConfig.email}`, label: 'Email' },
]

export default function Footer() {
  const openContact = useContactModal()

  return (
    <footer id="contact" className="border-t border-border bg-surface px-6 pt-20 pb-10">
      <div className="mx-auto max-w-7xl">
        {/* CTA */}
        <div className="mb-16 text-center">
          <p className="section-label mb-4">Get in touch</p>
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-text-primary md:text-6xl lg:text-7xl">
            Let's turn data into <br />
            <span className="text-accent">decisions.</span>
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Open to Senior Data Analyst/Lead, Analytics Manager, and Data Engineer roles, remote or hybrid in
            the Chicago area.
          </p>
          <div className="mb-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-text-primary hover:text-accent-strong"
            >
              <Mail size={18} aria-hidden="true" /> {siteConfig.email}
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-text-primary hover:text-accent-strong"
            >
              <LinkedinIcon /> linkedin.com/in/sudhabh31
            </a>
          </div>
          <button
            onClick={openContact}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-strong px-8 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-strong-hover hover:shadow-accent"
          >
            Say Hello <ArrowUpRight size={16} />
          </button>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-8 border-t border-border pt-10 md:flex-row">
          {/* Nav links */}
          <div className="flex flex-wrap justify-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm text-text-secondary no-underline transition-colors hover:text-text-primary"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label === 'Email' ? undefined : '_blank'}
                rel={social.label === 'Email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-text-secondary transition-all hover:border-accent hover:text-accent hover:shadow-soft"
              >
                <social.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-text-tertiary">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
