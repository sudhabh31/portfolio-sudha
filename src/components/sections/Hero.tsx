import MagneticButton from '@/components/ui/MagneticButton'
import LinkedinIcon from '@/components/ui/LinkedinIcon'
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { siteConfig } from '@/lib/constants'
import { useContactModal } from '@/lib/ContactContext'

export default function Hero() {
  const openContact = useContactModal()

  return (
    <section className="relative flex items-center overflow-hidden px-6 pb-16 lg:min-h-[calc(100vh-9rem)]">
      {/* Abstract wave background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top waves - muted peach, wide smooth curves */}
          <path
            d="M0,0 L1440,0 L1440,120 C1200,160 1000,60 720,100 C440,140 200,50 0,90 Z"
            fill="#FDDAC2"
            opacity="0.10"
          />
          <path
            d="M0,0 L1440,0 L1440,80 C1100,130 850,40 600,80 C350,120 150,30 0,60 Z"
            fill="#FDDAC2"
            opacity="0.07"
          />

          {/* Bottom waves - cool gray-blue, wide smooth curves */}
          <path
            d="M0,900 L1440,900 L1440,780 C1200,740 1000,820 720,790 C440,760 200,840 0,800 Z"
            fill="#94A3B8"
            opacity="0.07"
          />
          <path
            d="M0,900 L1440,900 L1440,830 C1100,790 850,860 600,830 C350,800 150,870 0,850 Z"
            fill="#64748B"
            opacity="0.05"
          />
        </svg>
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 pt-28 lg:flex-row lg:gap-20">
        {/* Text content */}
        <div className="hero-rise flex-1 text-center lg:text-left">
          <p className="section-label mb-5">{siteConfig.headline}</p>

          <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-text-primary md:text-6xl lg:text-7xl">
            Turning <span className="text-accent">Data</span> into Decisions.
          </h1>

          <p className="mx-auto mb-5 max-w-xl text-lg leading-relaxed text-text-secondary lg:mx-0">
            10+ years building full-stack analytics, from Databricks pipelines to executive and
            customer-facing dashboards used daily by 100+ users. I lead teams that turn healthcare and
            enterprise data into revenue, savings, and faster decisions.
          </p>

          <p className="mx-auto mb-8 flex max-w-xl items-start justify-center gap-2 text-sm font-medium leading-relaxed text-text-primary lg:mx-0 lg:justify-start">
            <MapPin
              size={16}
              aria-hidden="true"
              className="mt-1 hidden flex-shrink-0 text-accent-strong sm:block"
            />
            <span>{siteConfig.status.join(' · ')}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {siteConfig.resumeUrl && (
              <MagneticButton
                href={siteConfig.resumeUrl}
                className="bg-accent-strong text-white hover:bg-accent-strong-hover hover:shadow-accent"
              >
                Download Resume <Download size={16} />
              </MagneticButton>
            )}
            <MagneticButton
              href="#projects"
              className={
                siteConfig.resumeUrl
                  ? 'border border-border-strong bg-surface text-text-primary hover:border-accent-strong hover:text-accent-strong'
                  : 'bg-accent-strong text-white hover:bg-accent-strong-hover hover:shadow-accent'
              }
            >
              View Work
            </MagneticButton>
            <MagneticButton
              onClick={openContact}
              className="border border-border-strong bg-surface text-text-primary hover:border-accent-strong hover:text-accent-strong"
            >
              Get in Touch <ArrowUpRight size={16} />
            </MagneticButton>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-text-primary transition-colors hover:border-accent-strong hover:text-accent-strong"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={`Email ${siteConfig.email}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-text-primary transition-colors hover:border-accent-strong hover:text-accent-strong"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Portrait / Visual */}
        <div className="relative flex-shrink-0">
          <div className="relative h-[280px] w-[280px] md:h-[400px] md:w-[400px]">
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-border/50" />
            <div className="absolute inset-3 rounded-full border border-border/30" />

            {/* Portrait photo */}
            <img
              src="/portrait.webp"
              alt={`Portrait of ${siteConfig.name}`}
              width={450}
              height={450}
              fetchPriority="high"
              className="absolute inset-6 h-[calc(100%-48px)] w-[calc(100%-48px)] rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
