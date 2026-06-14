import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import VideoShowcase from './components/VideoShowcase'
import Results from './components/Results'
import Testimonials from './components/Testimonials'
import Process from './components/Process'
import WhyMe from './components/WhyMe'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <VideoShowcase />
        <Results />
        <Testimonials />
        <Process />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
