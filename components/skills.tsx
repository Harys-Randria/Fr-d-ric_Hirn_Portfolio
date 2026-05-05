'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { Server, Layout, Database, GitBranch, Box } from 'lucide-react'

const { skills } = portfolioData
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
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Catégories avec icônes ─── */
const skillCategories = [
  {
    title: 'Back-End',
    skills: skills.backEnd,
    Icon: Server,
    accent: colors.accent2,
  },
  {
    title: 'Front-End',
    skills: skills.frontEnd,
    Icon: Layout,
    accent: colors.glow,
  },
  {
    title: 'Bases de données',
    skills: skills.databases,
    Icon: Database,
    accent: colors.accent2,
  },
  {
    title: 'DevOps & Outils',
    skills: skills.devOps,
    Icon: GitBranch,
    accent: colors.accent,
  },
  {
    title: 'Architecture',
    skills: skills.architecture,
    Icon: Box,
    accent: colors.glow,
  },
]

/* ─── Aplatir pour le bandeau mots-clés ─── */
const allSkills = [
  ...skills.backEnd,
  ...skills.frontEnd,
  ...skills.databases,
  ...skills.devOps,
  ...skills.architecture,
]
  .flatMap((s) => s.split(' / '))
  .filter((t, i, arr) => arr.indexOf(t) === i)
  .slice(0, 18)

const Skills = () => (
  <section
    id="skills"
    className="relative py-24 lg:py-32 overflow-hidden"
    style={{ background: '#020B1A' }}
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
      className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none translate-x-1/4 translate-y-1/4"
      style={{
        background: `radial-gradient(ellipse at center, ${colors.glow}06 0%, transparent 60%)`,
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
            {skills.title}
          </span>

          <h2
            className="font-extrabold leading-[0.95] tracking-tight max-w-2xl"
            style={{
              color: colors.text,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Stack & outils
            <br />
            <span
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              maîtrisés
            </span>
          </h2>
        </motion.div>

        {/* ── Grille 3 + 2 ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-16">
          {skillCategories.map((category) => {
            const { Icon, accent } = category
            return (
              <motion.div
                key={category.title}
                variants={item}
                className="group p-6 lg:p-7 rounded-2xl transition-all duration-500"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${accent}30`
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3), 0 0 24px ${accent}06`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.muted
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* En-tête catégorie */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: `${accent}12`,
                      border: `1px solid ${accent}20`,
                    }}
                  >
                    <Icon
                      size={18}
                      style={{
                        color: accent,
                        filter: `drop-shadow(0 0 6px ${accent}30)`,
                      }}
                    />
                  </div>
                  <h3
                    className="text-base font-bold tracking-tight"
                    style={{ color: colors.text }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="space-y-2.5">
                  {category.skills.map((skill, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span
                        className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                        style={{ background: accent, opacity: 0.6 }}
                      />
                      <span
                        className="text-sm leading-relaxed"
                        style={{ color: colors.textSecondary }}
                      >
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ── Bandeau mots-clés ── */}
        <motion.div
          variants={item}
          className="p-6 lg:p-8 rounded-2xl flex flex-wrap gap-2.5 items-center"
          style={{
            background: colors.surface,
            border: `1px solid ${colors.muted}`,
          }}
        >
          <span
            className="text-xs font-semibold uppercase tracking-widest mr-3 flex-shrink-0"
            style={{ color: colors.textSecondary }}
          >
            Mots-clés
          </span>
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300"
              style={{
                background: 'transparent',
                border: `1px solid ${colors.muted}`,
                color: colors.textSecondary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${colors.accent2}40`
                e.currentTarget.style.color = colors.text
                e.currentTarget.style.background = `${colors.accent2}08`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.muted
                e.currentTarget.style.color = colors.textSecondary
                e.currentTarget.style.background = 'transparent'
              }}
            >
              {skill}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  </section>
)

export default Skills