'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { Briefcase, MapPin, Calendar, ArrowUpRight, Building2 } from 'lucide-react'

const { experience } = portfolioData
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

/* ─── Stats globales ─── */
const totalMissions = experience.length
const allTech = [...new Set(experience.flatMap((j) => j.technologies))]
const topTech = allTech.slice(0, 8)

const Experience = () => (
  <section
    id="experience"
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
          'radial-gradient(ellipse 60% 50% at 50% 30%, black 20%, transparent 70%)',
      }}
    />

    {/* ── Glow orb ── */}
    <div
      className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none -translate-y-1/4 translate-x-1/4"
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
            Parcours
          </span>

          <h2
            className="font-extrabold leading-[0.95] tracking-tight max-w-3xl"
            style={{
              color: colors.text,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            {totalMissions} missions,{' '}
            <span
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {experience.length} ans
            </span>
            <br />
            à livrer des applications fiables et scalables
          </h2>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative">
          {/* Ligne verticale */}
          <div
            className="absolute left-[19px] top-3 bottom-3 w-px hidden sm:block"
            style={{ background: `linear-gradient(180deg, ${colors.accent2}30, ${colors.accent}30, transparent)` }}
          />

          <div className="space-y-8">
            {experience.map((job, index) => (
              <motion.div key={index} variants={item} className="sm:pl-14 relative">
                {/* Point timeline */}
                <div
                  className="hidden sm:flex absolute left-[11px] top-3 w-[17px] h-[17px] rounded-full items-center justify-center"
                  style={{
                    background: index === 0 ? `${colors.accent2}20` : colors.surface,
                    border: `2px solid ${index === 0 ? colors.accent2 : colors.muted}`,
                  }}
                >
                  {index === 0 && (
                    <span
                      className="w-[7px] h-[7px] rounded-full"
                      style={{ background: colors.accent2 }}
                    />
                  )}
                </div>

                {/* Card */}
                <div
                  className="group p-6 lg:p-8 rounded-3xl transition-all duration-500"
                  style={{
                    background: index === 0 ? `${colors.accent2}04` : colors.surface,
                    border: `1px solid ${index === 0 ? `${colors.accent2}25` : colors.muted}`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${colors.accent2}30`
                    e.currentTarget.style.transform = 'translateX(4px)'
                    e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3), 0 0 24px ${colors.accent2}04`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      index === 0 ? `${colors.accent2}25` : colors.muted
                    e.currentTarget.style.transform = 'translateX(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div className="space-y-5">
                    {/* En-tête */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div>
                        <h3
                          className="text-lg lg:text-xl font-bold tracking-tight mb-1"
                          style={{ color: colors.text }}
                        >
                          {job.position}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span
                            className="inline-flex items-center gap-1.5 font-semibold"
                            style={{ color: colors.accent2 }}
                          >
                            <Building2 size={14} />
                            {job.company}
                          </span>
                          {job.location && (
                            <span
                              className="inline-flex items-center gap-1.5"
                              style={{ color: colors.textSecondary }}
                            >
                              <MapPin size={13} />
                              {job.location}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Période */}
                      <div
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0"
                        style={{
                          background: colors.surface,
                          border: `1px solid ${colors.muted}`,
                          color: colors.textSecondary,
                        }}
                      >
                        <Calendar size={12} />
                        {job.period}
                      </div>
                    </div>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: colors.textSecondary }}
                    >
                      {job.description}
                    </p>

                    {/* Réalisations */}
                    <div className="space-y-3">
                      {job.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                            style={{
                              background:
                                index === 0 ? colors.accent2 : colors.textSecondary,
                              opacity: index === 0 ? 1 : 0.5,
                            }}
                          />
                          <span
                            className="text-sm leading-relaxed"
                            style={{ color: colors.textSecondary }}
                          >
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {job.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg text-xs font-medium transition-all duration-300"
                          style={{
                            background: colors.surface,
                            border: `1px solid ${colors.muted}`,
                            color: colors.textSecondary,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = `${colors.accent2}40`
                            e.currentTarget.style.color = colors.text
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = colors.muted
                            e.currentTarget.style.color = colors.textSecondary
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Footer : stack global ── */}
        <motion.div variants={item} className="mt-16 text-center">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: colors.textSecondary }}
          >
            Stack maîtrisé
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {topTech.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-xl text-sm font-medium backdrop-blur-sm transition-all duration-300"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                  color: colors.text,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = colors.accent2
                  e.currentTarget.style.boxShadow = `0 0 16px ${colors.accent2}20`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.muted
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
)

export default Experience