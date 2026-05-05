'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { theme } from '@/lib/theme'

const { colors } = theme
const { personal, social } = portfolioData

const navItems = [
  { href: '#about', label: 'À propos' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Expérience' },
  { href: '#projects', label: 'Réalisations' },
]

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems.map((item) => item.href.replace('#', ''))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const isActive = (href: string) => activeSection === href.replace('#', '')

  const initials = personal.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? `${colors.background}F0` : 'transparent',
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        borderBottom: scrolled ? `1px solid ${colors.muted}` : '1px solid transparent',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all duration-500 group-hover:scale-105 group-hover:shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${colors.accent2} 0%, ${colors.glow} 100%)`,
                color: colors.background,
                boxShadow: scrolled ? `0 0 20px ${colors.accent2}20` : 'none',
              }}
            >
              {initials}
            </div>
            <div className="hidden sm:block">
              <span
                className="font-bold text-sm tracking-tight transition-colors duration-300"
                style={{ color: colors.text }}
              >
                {personal.name.split(' ')[0]}
              </span>
              <span
                className="font-normal text-sm tracking-tight ml-1.5 transition-colors duration-300"
                style={{ color: colors.textSecondary }}
              >
                Freelance
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-xl group"
                style={{
                  color: isActive(item.href) ? colors.text : colors.textSecondary,
                  background: isActive(item.href) ? colors.surface : 'transparent',
                }}
              >
                {isActive(item.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: colors.surface,
                      border: `1px solid ${colors.muted}`,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="text-sm font-medium transition-colors duration-300 hover:text-white flex items-center gap-1.5"
              style={{ color: colors.textSecondary }}
            >
              {personal.email.split('@')[0]}
              <span style={{ color: colors.accent2 }}>@</span>
              {personal.email.split('@')[1]}
            </a>

            {/* ✅ CTA redirige vers #contact */}
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'transparent',
                border: `1px solid ${colors.border}`,
                color: colors.accent2,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${colors.accent2}12`
                e.currentTarget.style.borderColor = colors.accent2
                e.currentTarget.style.boxShadow = `0 0 24px ${colors.accent2}20`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = colors.border
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <span>Rendez-vous</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-xl transition-all duration-300"
            style={{
              color: colors.text,
              background: isOpen ? colors.surface : 'transparent',
              border: isOpen ? `1px solid ${colors.muted}` : '1px solid transparent',
            }}
            aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div
                className="mt-5 pt-5 pb-3 flex flex-col gap-1"
                style={{ borderTop: `1px solid ${colors.muted}` }}
              >
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300"
                    style={{
                      color: isActive(item.href) ? colors.text : colors.textSecondary,
                      background: isActive(item.href) ? colors.surface : 'transparent',
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.a
                  href={`mailto:${personal.email}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 }}
                  className="px-4 py-3 text-sm rounded-xl transition-all duration-300"
                  style={{
                    color: colors.textSecondary,
                    background: colors.surface,
                    border: `1px solid ${colors.muted}`,
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  {personal.email}
                </motion.a>

                {/* ✅ Mobile CTA redirige vers #contact */}
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (navItems.length + 1) * 0.05 }}
                  className="mt-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-center flex items-center justify-center gap-2 transition-all duration-300"
                  style={{
                    background: colors.accent2,
                    color: colors.background,
                    boxShadow: `0 4px 20px ${colors.accent2}30`,
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowUpRight size={14} />
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navigation