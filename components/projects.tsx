'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { ExternalLink, Globe, ArrowUpRight } from 'lucide-react'

const { projects } = portfolioData
const { colors } = theme

/* ─── Motion ─── */
const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Icônes par type de projet ─── */
const projectAccents = [
  { gradient: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.glow} 100%)`, label: 'SaaS' },
  { gradient: `linear-gradient(135deg, ${colors.glow} 0%, ${colors.accent2} 100%)`, label: 'Marketplace' },
  { gradient: `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accent2} 100%)`, label: 'Site Vitrine' },
]

const Projects = () => (
  <section
    id="projects"
    className="relative py-24 lg:py-32 overflow-hidden"
    style={{ background: colors.background }}
  >
    {/* ── Fond ── */}
    <div
      className="absolute inset-0 pointer-events-none opacity-30"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        maskImage:
          'radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%)',
      }}
    />

    {/* ── Glow orb ── */}
    <div
      className="absolute bottom-0 left-0 w-[600px] h-[600px] pointer-events-none -translate-x-1/4 translate-y-1/4"
      style={{
        background: `radial-gradient(ellipse at center, ${colors.accent2}06 0%, transparent 60%)`,
        filter: 'blur(80px)',
      }}
    />

    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {/* ── En-tête ── */}
        <motion.div variants={item} className="mb-16 lg:mb-20">
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6"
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
            Réalisations
          </span>

          <h2
            className="font-extrabold leading-[0.95] tracking-tight max-w-3xl"
            style={{
              color: colors.text,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Projets{' '}
            <span
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              livrés
            </span>
            <br />
            en production
          </h2>
        </motion.div>

        {/* ─── Grille projets ─── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const accent = projectAccents[index % projectAccents.length]

            return (
              <motion.div
                key={project.title}
                variants={item}
                className="group relative rounded-3xl overflow-hidden transition-all duration-500 flex flex-col"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${colors.accent2}30`
                  e.currentTarget.style.transform = 'translateY(-6px)'
                  e.currentTarget.style.boxShadow = `0 32px 64px rgba(0,0,0,0.5), 0 0 48px ${colors.accent2}08`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.muted
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Barre supérieure colorée */}
                <div
                  className="h-1.5 w-full flex-shrink-0"
                  style={{ background: accent.gradient }}
                />

                <div className="p-6 lg:p-7 flex flex-col flex-grow">
                  {/* Type + URL */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      style={{
                        background: `${colors.accent2}10`,
                        color: colors.accent2,
                        border: `1px solid ${colors.accent2}20`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: colors.accent2 }}
                      />
                      {accent.label}
                    </span>

                    {project.url && (
                      <a
                        href={`https://${project.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium transition-colors duration-300"
                        style={{ color: colors.textSecondary }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = colors.accent2
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color = colors.textSecondary
                        }}
                      >
                        <Globe size={13} />
                        <span className="hidden sm:inline">{project.url}</span>
                      </a>
                    )}
                  </div>

                  {/* Titre */}
                  <h3
                    className="text-xl font-bold mb-3 tracking-tight leading-tight"
                    style={{ color: colors.text }}
                  >
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-5 flex-grow"
                    style={{ color: colors.textSecondary }}
                  >
                    {project.description}
                  </p>

                  {/* Réalisations */}
                  <div className="space-y-2.5 mb-5">
                    {project.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <span
                          className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                          style={{ background: colors.accent2, opacity: 0.7 }}
                        />
                        <span
                          className="text-xs leading-relaxed"
                          style={{ color: colors.textSecondary }}
                        >
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-5 pt-3" style={{ borderTop: `1px solid ${colors.muted}` }}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium"
                        style={{
                          background: `${colors.accent2}06`,
                          color: colors.textSecondary,
                          border: `1px solid ${colors.muted}`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Lien */}
                  {project.url && (
                    <a
                      href={`https://${project.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold transition-all duration-500 group/link"
                      style={{
                        background: 'transparent',
                        border: `1px solid ${colors.border}`,
                        color: colors.accent2,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `${colors.accent2}12`
                        e.currentTarget.style.borderColor = colors.accent2
                        e.currentTarget.style.boxShadow = `0 0 24px ${colors.accent2}15`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent'
                        e.currentTarget.style.borderColor = colors.border
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <span>Visiter le site</span>
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300"
                      />
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ── Citation de fermeture ── */}
        <motion.p
          variants={item}
          className="mt-16 text-center text-sm italic max-w-xl mx-auto leading-relaxed"
          style={{ color: `${colors.textSecondary}80` }}
        >
          « Chaque projet est livré clé en main, documenté, testé et prêt pour la
          production. »
        </motion.p>
      </motion.div>
    </div>
  </section>
)

export default Projects