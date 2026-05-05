'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { Rocket, Code2, HeartHandshake } from 'lucide-react'

const { expertise } = portfolioData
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
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Icônes par domaine ─── */
const areaIcons = [Rocket, Code2, HeartHandshake]

/* ─── Accroches visuelles par carte ─── */
const areaAccroches = [
  'Pilotage complet de A à Z',
  'Stack C# .NET & Java J2EE',
  'Qualité, maintenance & support',
]

const Expertise = () => (
  <section
    id="expertise"
    className="relative py-24 lg:py-32 overflow-hidden"
    style={{ background: '#020617' }}
  >
    {/* ── Fond : grid subtile ── */}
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

    {/* ── Glow orb centrale ── */}
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] pointer-events-none"
      style={{
        background: `radial-gradient(ellipse at center, ${colors.glow}08 0%, transparent 60%)`,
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
          {/* Étiquette */}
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
            {expertise.title}
          </span>

          {/* Titre */}
          <h2
            className="font-extrabold leading-[0.95] tracking-tight max-w-3xl"
            style={{
              color: colors.text,
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              letterSpacing: '-0.03em',
            }}
          >
            Une expertise{' '}
            <span
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              fullstack
            </span>{' '}
            taillée pour
            <br />
            les projets critiques
          </h2>
        </motion.div>

        {/* ── Grille 3 colonnes ── */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {expertise.areas.map((area, index) => {
            const Icon = areaIcons[index]
            const accroche = areaAccroches[index]

            return (
              <motion.div
                key={area.name}
                variants={item}
                className="group relative p-8 lg:p-10 rounded-3xl transition-all duration-500 flex flex-col"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = `${colors.accent2}30`
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = `0 24px 60px rgba(0,0,0,0.4), 0 0 40px ${colors.accent2}08`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = colors.muted
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Icône + accroche */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-500 group-hover:scale-110"
                    style={{
                      background: `${colors.accent2}10`,
                      border: `1px solid ${colors.accent2}20`,
                    }}
                  >
                    <Icon
                      size={22}
                      style={{
                        color: colors.accent2,
                        filter: `drop-shadow(0 0 8px ${colors.accent2}40)`,
                      }}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold tracking-tight leading-tight"
                      style={{ color: colors.text }}
                    >
                      {area.name}
                    </h3>
                    <p
                      className="text-xs font-medium mt-0.5"
                      style={{ color: colors.accent2 }}
                    >
                      {accroche}
                    </p>
                  </div>
                </div>

                {/* Description complète — jamais tronquée */}
                <p
                  className="text-sm leading-relaxed flex-grow"
                  style={{ color: colors.textSecondary }}
                >
                  {area.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* ── Citation de fermeture ── */}
        <motion.p
          variants={item}
          className="mt-16 text-center text-sm italic max-w-2xl mx-auto leading-relaxed"
          style={{ color: `${colors.textSecondary}80` }}
        >
          « 9 ans à transformer la complexité en solutions robustes. Backend, cloud,
          architecture — je construis ce qui dure. »
        </motion.p>
      </motion.div>
    </div>
  </section>
)

export default Expertise