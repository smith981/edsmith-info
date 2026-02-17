import { useTheme } from './hooks/useTheme'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'

export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div className="flex min-h-screen flex-col">
      <Header theme={theme} toggleTheme={toggle} />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
