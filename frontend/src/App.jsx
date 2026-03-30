import Cursor from './components/Cursor'
import Particles from './components/Particles'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Detector from './components/Detector'
import About from './components/About'
import Footer from './components/Footer'
import { useActiveSection } from './hooks/useActiveSection'

const SECTIONS = ['home', 'detector', 'about']

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function App() {
  const activeSection = useActiveSection(SECTIONS)

  return (
    <>
      {/* Custom cursor */}
      <Cursor />

      {/* Particle network background */}
      <Particles />

      {/* Scanlines + grid overlay */}
      <div className="grid-bg scanlines min-h-screen">
        <div className="relative z-10">
          <Navbar activeSection={activeSection} scrollTo={scrollTo} />
          <main>
            <Hero    scrollTo={scrollTo} />
            <Detector />
            <About />
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}
