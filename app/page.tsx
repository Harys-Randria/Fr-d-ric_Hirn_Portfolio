import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import About from '@/components/about'
import Expertise from '@/components/expertise'
import Skills from '@/components/skills'
import Experience from '@/components/experience'
import Projects from '@/components/projects'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <Hero />

      {/* Transition fluide vers About */}
      <div className="h-6 bg-gradient-to-b from-[#020617] to-[#020B1A]" />
      <About />

      {/* Transition fluide vers Expertise */}
      <div className="h-6 bg-gradient-to-b from-[#020B1A] to-[#020617]" />
      <Expertise />

      {/* Transition fluide vers Skills */}
      <div className="h-6 bg-gradient-to-b from-[#020617] to-[#020B1A]" />
      <Skills />

      {/* Transition fluide vers Experience */}
      <div className="h-6 bg-gradient-to-b from-[#020B1A] to-[#020617]" />
      <Experience />

      {/* Transition fluide vers Projects */}
      <div className="h-6 bg-gradient-to-b from-[#020617] to-[#020B1A]" />
      <Projects />

      {/* Transition fluide vers Contact */}
      <div className="h-6 bg-gradient-to-b from-[#020B1A] to-[#020617]" />
      <Contact />

      <Footer />
    </main>
  )
}