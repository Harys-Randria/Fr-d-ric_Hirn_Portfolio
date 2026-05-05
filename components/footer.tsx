'use client'

import { motion, type Variants } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

const { personal, social, about } = portfolioData
const { colors } = theme
const currentYear = new Date().getFullYear()

/* ─── Motion ─── */
const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
}

/* ─── Données ─── */
const initials = personal.name
  .split(' ')
  .map((n) => n[0])
  .join('')

const footerLinks = [
  { label: 'À propos', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Réalisations', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const Footer = () => (
  <footer
    className="relative overflow-hidden"
    style={{ background: colors.background }}
  >
    {/* ── Ligne supérieure néon ── */}
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="h-px origin-left"
      style={{
        background: `linear-gradient(90deg, ${colors.accent2}, ${colors.glow}, ${colors.accent})`,
      }}
    />

    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* ── Grille principale ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* ── Colonne 1 : Identité ── */}
          <div className="lg:col-span-4">
            <motion.div variants={item} className="space-y-5">
              {/* Logo */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold"
                style={{
                  background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.glow} 100%)`,
                  color: colors.background,
                }}
              >
                {initials}
              </div>

              <div>
                <h3
                  className="text-lg font-bold tracking-tight"
                  style={{ color: colors.text }}
                >
                  {personal.name}
                </h3>
                <p
                  className="text-sm mt-1 leading-relaxed"
                  style={{ color: colors.textSecondary }}
                >
                  {personal.subtitle}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2.5 text-sm transition-colors duration-300"
                  style={{ color: colors.textSecondary }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.accent2
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = colors.textSecondary
                  }}
                >
                  <Mail size={14} />
                  {personal.email}
                </a>
                <br />
                <a
                  href={`tel:${personal.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-sm transition-colors duration-300"
                  style={{ color: colors.textSecondary }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.accent2
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = colors.textSecondary
                  }}
                >
                  <Phone size={14} />
                  {personal.phone}
                </a>
                <br />
                <span
                  className="inline-flex items-center gap-2.5 text-sm"
                  style={{ color: colors.textSecondary }}
                >
                  <MapPin size={14} />
                  {personal.location}
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── Colonne 2 : Navigation ── */}
          <div className="lg:col-span-3">
            <motion.div variants={item}>
              <h4
                className="text-xs font-semibold uppercase tracking-[0.25em] mb-6"
                style={{ color: colors.textSecondary }}
              >
                Navigation
              </h4>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-300"
                      style={{ color: colors.textSecondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.text
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.textSecondary
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── Colonne 3 : Réseaux ── */}
          <div className="lg:col-span-2">
            <motion.div variants={item}>
              <h4
                className="text-xs font-semibold uppercase tracking-[0.25em] mb-6"
                style={{ color: colors.textSecondary }}
              >
                Réseaux
              </h4>
              <ul className="space-y-3">
                {[
                  {
                    label: 'LinkedIn',
                    url: social.linkedin.startsWith('http')
                      ? social.linkedin
                      : `https://${social.linkedin}`,
                  },
                  {
                    label: 'Malt',
                    url: social.malt.startsWith('http')
                      ? social.malt
                      : `https://${social.malt}`,
                  },
                  {
                    label: 'Calendly',
                    url: social.calendly?.startsWith('http')
                      ? social.calendly
                      : `https://${social.calendly}`,
                  },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm transition-colors duration-300 group"
                      style={{ color: colors.textSecondary }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = colors.accent2
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = colors.textSecondary
                      }}
                    >
                      {link.label}
                      <ArrowUpRight
                        size={12}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* ── Colonne 4 : CTA ── */}
          <div className="lg:col-span-3">
            <motion.div variants={item}>
              <h4
                className="text-xs font-semibold uppercase tracking-[0.25em] mb-6"
                style={{ color: colors.textSecondary }}
              >
                Démarrer
              </h4>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: colors.textSecondary }}
              >
                Disponible pour vos projets SaaS, API et applications métiers.
              </p>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-500 group"
                style={{
                  background: 'transparent',
                  border: `1px solid ${colors.border}`,
                  color: colors.accent2,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${colors.accent2}12`
                  e.currentTarget.style.borderColor = colors.accent2
                  e.currentTarget.style.boxShadow = `0 0 20px ${colors.accent2}15`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                  e.currentTarget.style.borderColor = colors.border
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <Mail size={14} />
                <span>Me contacter</span>
                <ArrowUpRight
                  size={13}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                />
              </a>
            </motion.div>
          </div>
        </div>

        {/* ── Séparateur ── */}
        <motion.div
          variants={item}
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: `1px solid ${colors.muted}` }}
        >
          <p
            className="text-xs"
            style={{ color: colors.textSecondary }}
          >
            © {currentYear} {personal.name} — Tous droits réservés.
          </p>
          <p
            className="text-xs text-center"
            style={{ color: `${colors.textSecondary}80` }}
          >
            {personal.website} — Développeur Fullstack Freelance C# .NET & Java
          </p>
        </motion.div>
      </motion.div>
    </div>
  </footer>
)

export default Footer