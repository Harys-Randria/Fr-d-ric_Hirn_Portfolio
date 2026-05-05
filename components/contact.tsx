'use client'

import { motion, type Variants } from 'framer-motion'
import Image from 'next/image'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  ArrowUpRight,
  Linkedin,
  Copy,
  Check,
} from 'lucide-react'
import { useState } from 'react'

const { personal, social } = portfolioData
const { colors, logos } = theme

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
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Contacts ─── */
const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: personal.email,
    link: `mailto:${personal.email}`,
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: personal.phone,
    link: `tel:${personal.phone.replace(/\s/g, '')}`,
  },
  {
    icon: MapPin,
    label: 'Localisation',
    value: personal.location,
  },
]

/* ─── Plateformes freelance avec logos ─── */
const platforms = [
  {
    name: 'Malt',
    logo: logos.malt,
    url: social.malt.startsWith('http') ? social.malt : `https://${social.malt}`,
    description: 'Profil vérifié, disponible pour missions',
  },
  {
    name: 'Collective',
    logo: logos.collective,
    url: social.collective?.startsWith('http')
      ? social.collective
      : `https://${social.collective}`,
    description: 'Membre de la communauté freelance',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: social.linkedin.startsWith('http')
      ? social.linkedin
      : `https://${social.linkedin}`,
    description: 'Réseau professionnel',
  },
]

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section
      id="contact"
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
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none -translate-y-1/4 translate-x-1/4"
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
          <motion.div variants={item} className="mb-16 lg:mb-20 text-center">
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
              Contact
            </span>

            <h2
              className="font-extrabold leading-[0.95] tracking-tight"
              style={{
                color: colors.text,
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                letterSpacing: '-0.03em',
              }}
            >
              Parlons de
              <br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.accent} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                votre projet
              </span>
            </h2>
          </motion.div>

          {/* ── Grille contact + calendly ── */}
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* ── Colonne gauche : coordonnées + plateformes ── */}
            <motion.div variants={item} className="lg:col-span-3 space-y-6">
              {/* Coordonnées */}
              <div className="space-y-4">
                {contactMethods.map((method) => {
                  const Icon = method.icon
                  const isClickable = !!method.link

                  const content = (
                    <div
                      className={`group flex items-start gap-5 p-5 lg:p-6 rounded-2xl transition-all duration-500 ${
                        isClickable ? 'cursor-pointer' : ''
                      }`}
                      style={{
                        background: colors.surface,
                        border: `1px solid ${colors.muted}`,
                      }}
                      onMouseEnter={(e) => {
                        if (!isClickable) return
                        e.currentTarget.style.borderColor = `${colors.accent2}30`
                        e.currentTarget.style.transform = 'translateX(6px)'
                        e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,0.2), 0 0 16px ${colors.accent2}04`
                      }}
                      onMouseLeave={(e) => {
                        if (!isClickable) return
                        e.currentTarget.style.borderColor = colors.muted
                        e.currentTarget.style.transform = 'translateX(0)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500"
                        style={{
                          background: `${colors.accent2}10`,
                          border: `1px solid ${colors.accent2}20`,
                        }}
                      >
                        <Icon
                          size={20}
                          style={{
                            color: colors.accent2,
                            filter: `drop-shadow(0 0 6px ${colors.accent2}30)`,
                          }}
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h3
                          className="text-sm font-semibold mb-1"
                          style={{ color: colors.text }}
                        >
                          {method.label}
                        </h3>
                        <p
                          className="text-base font-medium truncate"
                          style={{ color: colors.textSecondary }}
                        >
                          {method.value}
                        </p>
                      </div>
                      {method.label === 'Email' && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleCopyEmail()
                          }}
                          className="p-2 rounded-xl transition-all duration-300 flex-shrink-0"
                          style={{
                            background: 'transparent',
                            border: `1px solid ${colors.muted}`,
                            color: colors.textSecondary,
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = `${colors.accent2}30`
                            e.currentTarget.style.color = colors.accent2
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = colors.muted
                            e.currentTarget.style.color = colors.textSecondary
                          }}
                          aria-label="Copier l'email"
                        >
                          {copied ? (
                            <Check size={16} style={{ color: '#10b981' }} />
                          ) : (
                            <Copy size={16} />
                          )}
                        </button>
                      )}
                      {isClickable && method.label !== 'Email' && (
                        <ArrowUpRight
                          size={16}
                          className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{ color: colors.textSecondary, marginTop: 2 }}
                        />
                      )}
                    </div>
                  )

                  return isClickable ? (
                    <a key={method.label} href={method.link}>
                      {content}
                    </a>
                  ) : (
                    <div key={method.label}>{content}</div>
                  )
                })}
              </div>

              {/* ── Plateformes freelance ── */}
              <div>
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.25em] mb-4 px-1"
                  style={{ color: colors.textSecondary }}
                >
                  Plateformes
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {platforms.map((platform) => {
                    const isLogo = 'logo' in platform
                    return (
                      <a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center gap-3 p-5 rounded-2xl transition-all duration-500 text-center"
                        style={{
                          background: colors.surface,
                          border: `1px solid ${colors.muted}`,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `${colors.accent2}30`
                          e.currentTarget.style.transform = 'translateY(-4px)'
                          e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,0.3), 0 0 20px ${colors.accent2}06`
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = colors.muted
                          e.currentTarget.style.transform = 'translateY(0)'
                          e.currentTarget.style.boxShadow = 'none'
                        }}
                      >
                        {isLogo ? (
                          <Image
                            src={platform.logo}
                            alt={platform.name}
                            width={40}
                            height={40}
                            className="rounded-lg object-contain"
                            style={{ filter: 'brightness(0) invert(1)' }}
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center"
                            style={{
                              background: `${colors.accent2}12`,
                              border: `1px solid ${colors.accent2}20`,
                            }}
                          >
                            {platform.icon && (
                              <platform.icon
                                size={20}
                                style={{ color: colors.accent2 }}
                              />
                            )}
                          </div>
                        )}
                        <div>
                          <p
                            className="text-sm font-semibold mb-0.5"
                            style={{ color: colors.text }}
                          >
                            {platform.name}
                          </p>
                          <p
                            className="text-[11px] leading-tight"
                            style={{ color: colors.textSecondary }}
                          >
                            {platform.description}
                          </p>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* ── Colonne droite : carte Calendly ── */}
            {/* ── Colonne droite : carte Calendly ── */}
            <motion.div variants={item} className="lg:col-span-2">
              <div
                className="p-6 lg:p-8 rounded-3xl h-full flex flex-col justify-center sticky top-28"
                style={{
                  background: `${colors.accent2}04`,
                  border: `1px solid ${colors.accent2}20`,
                }}
              >
                {/* ✅ Logo Calendly + badge */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0"
                    style={{
                      background: '#006BFF',
                      boxShadow: `0 8px 24px rgba(0,107,255,0.3)`,
                    }}
                  >
                    <Image
                      src={logos.calendly}
                      alt="Calendly"
                      width={32}
                      height={32}
                      className="object-contain"
                      style={{ filter: 'brightness(0) invert(1)' }}
                    />
                  </div>
                  <div>
                    <h3
                      className="text-xl lg:text-2xl font-bold tracking-tight"
                      style={{ color: colors.text }}
                    >
                      Un rendez-vous ?
                    </h3>
                    <p
                      className="text-xs font-medium"
                      style={{ color: colors.accent2 }}
                    >
                      via Calendly
                    </p>
                  </div>
                </div>

                <p
                  className="text-sm leading-relaxed mb-8"
                  style={{ color: colors.textSecondary }}
                >
                  Choisissez un créneau directement dans mon agenda. C&apos;est
                  simple, rapide et sans engagement.
                </p>

                <a
                  href={
                    social.calendly?.startsWith('http')
                      ? social.calendly
                      : `https://${social.calendly}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-4 rounded-2xl text-sm font-bold transition-all duration-500 group"
                  style={{
                    background: '#006BFF',
                    color: '#FFFFFF',
                    boxShadow: '0 8px 32px rgba(0,107,255,0.25)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,107,255,0.40)'
                    e.currentTarget.style.transform = 'scale(1.02)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,107,255,0.25)'
                    e.currentTarget.style.transform = 'scale(1)'
                  }}
                >
                  <Image
                    src={logos.calendly}
                    alt=""
                    width={18}
                    height={18}
                    className="object-contain"
                    style={{ filter: 'brightness(0) invert(1)' }}
                  />
                  <span>Réserver sur Calendly</span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact