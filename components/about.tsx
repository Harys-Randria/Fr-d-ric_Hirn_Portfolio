'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { Building2, Quote } from 'lucide-react'

const { about, experience, personal } = portfolioData
const { colors } = theme

/* ─── Motion ─── */
const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Années d'XP ─── */
const yearsExp = experience.length

/* ─── Stats clés ─── */
const stats = [
  { value: `+${yearsExp}`, label: "années d'expertise" },
  { value: `${about.clients.length}+`, label: 'clients majeurs' },
  { value: `${experience.length}+`, label: 'missions livrées' },
  { value: '100%', label: 'code propre & scalable' },
]

/* ─── Points clés extraits de la description ─── */
const highlights = [
  'SaaS, API RESTful, applications métiers',
  'C# .NET Core / Java J2EE — fullstack',
  'Architecture & delivery end‑to‑end',
  'Support long terme & maintenance',
]

const About = () => (
  <section
    id="about"
    className="relative py-24 lg:py-32 overflow-hidden"
    style={{ background: '#020B1A' }}
  >
    {/* ── Fond : grid subtile ── */}
    <div
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        maskImage:
          'radial-gradient(ellipse 60% 50% at 50% 40%, black 30%, transparent 70%)',
      }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start"
      >
        {/* ── Colonne gauche : titre + stats ── */}
        <div className="lg:col-span-5">
          {/* Étiquette */}
          <motion.div variants={item} className="mb-6">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase"
              style={{
                background: `${colors.accent2}12`,
                border: `1px solid ${colors.accent2}20`,
                color: colors.accent2,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: colors.accent2 }}
              />
              {about.title}
            </span>
          </motion.div>

          {/* Titre */}
          <motion.h2
            variants={item}
            className="font-extrabold leading-[0.95] mb-6 tracking-tight"
            style={{
              color: colors.text,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            {personal.name.split(' ')[0]},{' '}
            <span style={{ color: colors.textSecondary, fontWeight: 300 }}>
              développeur
            </span>
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              fullstack freelance
            </span>
          </motion.h2>

          {/* Baseline */}
          <motion.p
            variants={item}
            className="text-lg leading-relaxed mb-10"
            style={{ color: colors.textSecondary }}
          >
            {personal.subtitle}
          </motion.p>

          {/* Stats grid */}
          <motion.div
            variants={item}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-2xl"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                }}
              >
                <div
                  className="text-2xl lg:text-3xl font-bold mb-1 tracking-tight"
                  style={{
                    background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.glow} 100%)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: colors.textSecondary }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Colonne droite : description + clients + highlights ── */}
        <div className="lg:col-span-7">
          {/* Citation */}
          <motion.div variants={item} className="mb-10">
            <Quote
              size={32}
              style={{ color: colors.accent2, opacity: 0.4 }}
              className="mb-4"
            />
            <p
              className="text-lg leading-relaxed font-light"
              style={{ color: `${colors.textSecondary}CC` }}
            >
              {about.description}
            </p>
          </motion.div>

          {/* Highlights */}
          <motion.div variants={item} className="mb-10">
            <h3
              className="text-sm font-semibold uppercase tracking-widest mb-5"
              style={{ color: colors.textSecondary }}
            >
              Spécialités
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-3 p-4 rounded-xl transition-all duration-300"
                  style={{
                    background: colors.surface,
                    border: `1px solid ${colors.muted}`,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ background: colors.accent2 }}
                  />
                  <span
                    className="text-sm font-medium leading-relaxed"
                    style={{ color: colors.textSecondary }}
                  >
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Clients */}
          <motion.div variants={item}>
            <h3
              className="text-sm font-semibold uppercase tracking-widest mb-5 flex items-center gap-2"
              style={{ color: colors.textSecondary }}
            >
              <Building2 size={14} style={{ color: colors.accent2 }} />
              Clients de confiance
            </h3>
            <div className="flex flex-wrap gap-3">
              {about.clients.map((client) => (
                <span
                  key={client}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: colors.surface,
                    border: `1px solid ${colors.muted}`,
                    color: colors.text,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${colors.accent2}40`
                    e.currentTarget.style.background = `${colors.accent2}08`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = colors.muted
                    e.currentTarget.style.background = colors.surface
                  }}
                >
                  {client}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
)

export default About