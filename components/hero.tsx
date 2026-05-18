'use client'

import { motion, type Variants } from 'framer-motion'
import Image from 'next/image'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'

const { personal, experience, skills, about } = portfolioData
const { colors } = theme

/* ─── Motion ─── */
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
}

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.9, ease: 'easeOut' as const } },
}

/* ─── Données dérivées ─── */
const allTech = [
  ...skills.backEnd,
  ...skills.frontEnd,
  ...skills.databases,
  ...skills.devOps,
  ...skills.architecture,
]
  .flatMap((s) => s.split(' / '))
  .filter((t, i, arr) => arr.indexOf(t) === i)
  .slice(0, 10)

const notableClients = about.clients
const yearsExp = experience.length
const firstName = personal.name.split(' ')[0]
const lastName = personal.name.split(' ').slice(1).join(' ')

/* ─── Problèmes résolus → storytelling ─── */
const problemsSolved = [
  { metric: '0', label: 'retard de livraison', desc: '100% des deadlines tenues' },
  { metric: '0', label: 'dette technique', desc: 'Code propre & Design Patterns' },
  { metric: '100%', label: 'clients satisfaits', desc: 'Partenariats long terme' },
]

const Hero = () => (
  <section
    id="hero"
    className="relative min-h-screen flex items-center overflow-hidden bg-[#020617]"
  >
    {/* Grid */}
    <div
      className="absolute inset-0 pointer-events-none dot-grid"
      style={{
        maskImage:
          'radial-gradient(ellipse 80% 60% at 50% 40%, black 20%, transparent 70%)',
      }}
    />

    {/* Glow bleu */}
    <div className="absolute top-1/2 right-0 w-[700px] h-[700px] pointer-events-none -translate-y-1/2 translate-x-1/4 glow-orb-blue" />

    {/* Glow rouge */}
    <div className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none glow-orb-red" />

    {/* Content */}
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 pt-28 pb-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
    >
      {/* ── Gauche ── */}
      <div className="lg:col-span-7">
        {/* Status */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-10">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-30"
              style={{ background: colors.accent2 }}
            />
            <span
              className="relative inline-flex rounded-full h-2.5 w-2.5"
              style={{
                background: colors.accent2,
                boxShadow: `0 0 12px ${colors.accent2}`,
              }}
            />
          </span>
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ color: colors.textSecondary }}
          >
            Freelance disponible — {personal.location}
          </span>
        </motion.div>

        {/* ── Nom complet + Titre ── */}
        <motion.div variants={item} className="mb-8">
          <h1
            className="font-extrabold leading-[0.9] tracking-tight"
            style={{
              color: colors.text,
              fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
              letterSpacing: '-0.04em',
            }}
          >
            {firstName}
            <br />
            <span style={{ color: colors.text, opacity: 0.6 }}>{lastName}</span>
          </h1>

          <p
            className="font-semibold mt-4"
            style={{
              fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
              background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: `drop-shadow(0 0 8px ${colors.accent2}40)`,
              letterSpacing: '-0.02em',
            }}
          >
            {personal.title}
          </p>
        </motion.div>

        {/* Baseline */}
        <motion.p
          variants={item}
          className="text-lg lg:text-xl mb-6 max-w-xl leading-relaxed font-light"
          style={{ color: colors.textSecondary }}
        >
          {personal.subtitle}
        </motion.p>

        {/* Pitch orienté résultat */}
        <motion.p
          variants={item}
          className="text-base mb-10 max-w-xl leading-relaxed"
          style={{ color: colors.textSecondary, opacity: 0.7 }}
        >
          +{yearsExp} ans à transformer la complexité en solutions robustes.{' '}
          <span style={{ color: `${colors.accent2}99` }}>
            Des applications qui tiennent la charge, livrées dans les délais, sans surprise.
          </span>
        </motion.p>

        {/* CTA */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-5 mb-12">
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm overflow-hidden transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: colors.accent2,
              color: colors.background,
              boxShadow: `0 8px 32px ${colors.accent2}30`,
            }}
          >
            <span className="relative z-10">Démarrer un projet</span>
            <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </a>
          <a
            href="#about"
            className="text-sm font-medium transition-colors duration-300"
            style={{ color: colors.textSecondary }}
            onMouseEnter={(e) => (e.currentTarget.style.color = colors.text)}
            onMouseLeave={(e) => (e.currentTarget.style.color = colors.textSecondary)}
          >
            Ou découvrir mon parcours ↓
          </a>
        </motion.div>

        {/* Stack */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-2">
          {allTech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur-sm transition-all duration-300"
              style={{
                background: colors.surface,
                border: `1px solid ${colors.muted}`,
                color: colors.textSecondary,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = colors.text
                e.currentTarget.style.borderColor = `${colors.accent2}30`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = colors.textSecondary
                e.currentTarget.style.borderColor = colors.muted
              }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ── Droite : photo + clients ── */}
      <motion.div variants={fadeIn} className="lg:col-span-5 relative">
        {/* Glow photo */}
        <div
          className="absolute inset-0 rounded-3xl"
          style={{
            background: `radial-gradient(circle at center, ${colors.glow}20 0%, transparent 70%)`,
            filter: 'blur(40px)',
            transform: 'scale(0.9)',
          }}
        />

        {/* Photo */}
        <div
          className="relative rounded-3xl overflow-hidden mb-8"
          style={{
            border: `1px solid ${colors.muted}`,
            boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
          }}
        >
          <Image
            src={personal.image}
            alt={personal.name}
            width={600}
            height={720}
            priority
            className="w-full h-auto object-cover"
            style={{ aspectRatio: '5/6' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 70%, #02061799 100%)`,
            }}
          />
        </div>

        {/* Badge années */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6, ease: 'easeOut' }}
          className="absolute top-4 -left-4 px-5 py-3 rounded-2xl backdrop-blur-md"
          style={{
            background: `#020617E6`,
            border: `1px solid ${colors.accent2}30`,
            boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
          }}
        >
          <span className="text-3xl font-bold leading-none" style={{ color: colors.accent2 }}>
            +10
          </span>
          <span className="block text-xs mt-0.5" style={{ color: colors.textSecondary }}>
            ans d'expertise
          </span>
        </motion.div>

        {/* Clients + problèmes résolus */}
        <motion.div variants={item} className="space-y-5">
          {/* Clients */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs mr-2" style={{ color: colors.textSecondary }}>
              Clients :
            </span>
            {notableClients.map((client) => (
              <span
                key={client}
                className="px-3 py-1.5 rounded-lg text-xs font-medium backdrop-blur-sm"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                  color: colors.textSecondary,
                }}
              >
                {client}
              </span>
            ))}
          </div>

          {/* Problèmes résolus */}
          <div className="grid grid-cols-3 gap-3">
            {problemsSolved.map((pb) => (
              <div
                key={pb.label}
                className="p-3 rounded-2xl text-center"
                style={{
                  background: colors.surface,
                  border: `1px solid ${colors.muted}`,
                }}
              >
                <div
                  className="text-xl font-bold leading-none mb-1"
                  style={{ color: colors.accent2 }}
                >
                  {pb.metric}
                </div>
                <div
                  className="text-[10px] font-medium leading-tight"
                  style={{ color: colors.text }}
                >
                  {pb.label}
                </div>
                <div
                  className="text-[9px] mt-0.5 leading-tight"
                  style={{ color: colors.textSecondary }}
                >
                  {pb.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  </section>
)

export default Hero