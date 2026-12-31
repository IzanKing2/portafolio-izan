import { Suspense, lazy, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Companion from '../components/Companion'
import SEO from '../components/SEO'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { I18nProvider } from '../i18n/I18nProvider'
import { isLocale, defaultLocale } from '../i18n/config'

const Proyectos = lazy(() => import('../components/Proyectos'))
const BetweenStory = lazy(() => import('../components/BetweenStory'))
const Method = lazy(() => import('../components/Method'))
const Tecnologias = lazy(() => import('../components/Tecnologias'))
const Experiencia = lazy(() => import('../components/Experiencia'))
const SobreMi = lazy(() => import('../components/SobreMi'))
const Contacto = lazy(() => import('../components/Contacto'))

function Home() {
  const { lang } = useParams()
  const locale = isLocale(lang) ? lang : defaultLocale
  const mainRef = useRef<HTMLElement | null>(null)
  useScrollProgress(mainRef)

  return (
    <I18nProvider locale={locale}>
      <MotionConfig reducedMotion="user">
        <SEO />
        <CustomCursor />
        <Navbar />
        <Hero />
        <main ref={mainRef} className="thread">
          <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
            <Proyectos />
            <BetweenStory />
            <Method />
            <Tecnologias />
            <Experiencia />
            <SobreMi />
            <Contacto />
          </Suspense>
        </main>
        <Footer />
        <Companion />
      </MotionConfig>
    </I18nProvider>
  )
}

export default Home
