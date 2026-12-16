import { Link } from 'react-router-dom'
import Icon from './Icon'
import Reveal from './Reveal'
import useCountUp from '../hooks/useCountUp'
import { profile, heroStats, socials, headlinePillars, heroProof } from '../data/profile'
import { CV_URL } from '../data/links'
import { scrollToId } from '../data/nav'

/* One pillar of the LinkedIn headline, linked to the work that proves it. */
function Pillar({ pillar }) {
  const className =
    'chip inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-body no-underline transition-colors duration-300 hover:border-primary hover:text-primary'
  const inner = (
    <>
      <Icon name={pillar.icon} size={13} className="text-primary" />
      {pillar.label}
    </>
  )

  if (pillar.scrollTo) {
    return (
      <a
        href={`#${pillar.scrollTo}`}
        onClick={(e) => {
          e.preventDefault()
          scrollToId(pillar.scrollTo)
        }}
        className={className}
      >
        {inner}
      </a>
    )
  }

  return (
    <Link to={pillar.to} className={className}>
      {inner}
    </Link>
  )
}

function StatBlock({ stat, delay }) {
  const [ref, value] = useCountUp(stat.value)

  return (
    <Reveal
      delay={delay}
      className="group relative flex-1 min-w-[130px] border-l border-hairline pl-4"
    >
      <div ref={ref}>
        <span className="block font-display text-3xl leading-none text-ink md:text-4xl">
          {value}
          <span className="text-primary">{stat.suffix}</span>
        </span>
        <p className="mt-1.5 text-xs leading-snug text-muted">{stat.label}</p>
      </div>
    </Reveal>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate grain flex min-h-[100svh] items-center overflow-hidden pt-[68px]"
    >
      <div className="aurora" aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />

      <div className="shell relative z-[2] grid w-full grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        {/* ── Left column ───────────────────────────── */}
        <div className="flex flex-col gap-5">
          <Reveal
            variant="scale"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-hairline bg-surface-soft/80 py-1.5 pl-2.5 pr-4 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-teal" />
            </span>
            <span className="text-xs font-medium text-body">{profile.heroAvailability}</span>
          </Reveal>

          <Reveal delay={70} className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" aria-hidden="true" />
            <span className="eyebrow">Hello, I&apos;m</span>
          </Reveal>

          <Reveal as="h1" delay={140} className="leading-[0.98]">
            Muhamad Yoga
            <br />
            <span className="text-gradient">Ibrahim</span>
          </Reveal>

          {/* The LinkedIn headline: the title, then its pillars as proof links */}
          <Reveal delay={210} className="flex flex-col gap-3">
            <p className="font-display text-[26px] leading-tight tracking-tight text-primary md:text-[34px]">
              AI Engineer
            </p>
            <p className="sr-only">{profile.headline}</p>
            <ul className="flex flex-wrap gap-2" aria-label="What I build">
              {headlinePillars.map((pillar) => (
                <li key={pillar.label}>
                  <Pillar pillar={pillar} />
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="p" delay={280} className="max-w-xl text-base leading-relaxed text-body md:text-lg">
            {profile.heroSummary}
          </Reveal>

          <Reveal delay={350} className="mt-2 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('work')
              }}
              className="btn btn-primary"
            >
              See the AI systems I build
              <Icon name="arrowRight" size={16} />
            </a>
            <a href={CV_URL} download={profile.cvFile} className="btn btn-ghost">
              <Icon name="download" size={16} />
              Download CV
            </a>

            {/* No divider before the icons: with four of them the row wraps on
                desktop, and a divider would be left dangling at the end of
                the button row. */}
            <div className="flex items-center gap-1.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  title={s.label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-hairline text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon name={s.icon} size={17} />
                </a>
              ))}
            </div>
          </Reveal>

          {/* The shortcut for someone screening against a job description */}
          <Reveal delay={400} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-soft">Hiring?</span>
            <Link
              to="/fit"
              className="link-underline inline-flex items-center gap-1.5 font-medium text-primary no-underline"
            >
              <Icon name="target" size={15} />
              Check my fit against your job description
            </Link>
            <span className="text-muted-soft" aria-hidden="true">
              ·
            </span>
            <Link to="/brief" className="link-underline font-medium text-body no-underline hover:text-primary">
              30-second brief
            </Link>
          </Reveal>

          {/* Stats strip */}
          <div className="mt-6 flex flex-wrap gap-y-6">
            {heroStats.map((stat, i) => (
              <StatBlock key={stat.label} stat={stat} delay={420 + i * 70} />
            ))}
          </div>
        </div>

        {/* ── Right column: proof panel, the CV one click away ── */}
        <Reveal variant="scale" delay={260} className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* Soft glow behind the card */}
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-accent-teal/20 blur-2xl"
          />

          <div className="ring-gradient relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-surface-card shadow-[var(--shadow-xl)] lg:min-h-[34rem]">
            {/* Window chrome */}
            <div className="z-10 flex shrink-0 items-center justify-between gap-3 border-b border-hairline-soft bg-canvas/90 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-error/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                </span>
                <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  What I ship
                </span>
              </div>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-colors hover:text-primary-active"
              >
                Open full CV
                <Icon name="external" size={12} />
              </a>
            </div>

            {/* Proof panel: one row per headline pillar, each opening its case study */}
            <ul className="flex min-h-0 flex-1 flex-col divide-y divide-hairline-soft overflow-y-auto">
              {heroProof.map((item) => (
                <li key={item.title} className="flex-1">
                  <Link
                    to={item.to}
                    className="group flex h-full items-start gap-4 px-5 py-4 no-underline transition-colors duration-300 hover:bg-primary/5"
                  >
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/12 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon name={item.icon} size={17} />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        {item.pillar}
                      </span>
                      <span className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
                        {item.title}
                        <Icon
                          name="arrowRight"
                          size={13}
                          className="text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </span>
                      <span className="text-[13px] leading-snug text-muted">{item.body}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-t border-hairline-soft bg-canvas/90 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="text-muted-soft">Stack</span>
              <span>Python · FastAPI · MCP · React/TypeScript · PostgreSQL</span>
            </div>
          </div>

        </Reveal>
      </div>

      {/* Scroll hint */}
      <button
        type="button"
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 z-[2] hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-soft transition-colors hover:text-primary cursor-pointer md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="relative grid h-9 w-[22px] place-items-start justify-center rounded-full border border-hairline pt-1.5">
          <span className="scroll-hint-dot h-1.5 w-1.5 rounded-full bg-primary" />
        </span>
      </button>
    </section>
  )
}
