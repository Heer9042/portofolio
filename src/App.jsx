import { useEffect } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/ProjectsAdvanced'
import Certificates from './components/Certificates'
import EducationExperience from './components/EducationExperience'
import GithubActivity from './components/GithubActivity'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('dark')
    root.classList.remove('light')
  }, [])

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-[#0B0F14] text-[#F1F5F9] overflow-x-clip w-full selection:bg-[#39D98A]/20 selection:text-[#39D98A]">
        <Navbar />
        <main className="w-full overflow-x-clip">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certificates />
          <EducationExperience />
          <GithubActivity />
          <Contact />
        </main>
        <Footer />
      </div>
    </LazyMotion>
  )
}
