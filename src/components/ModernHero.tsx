'use client'

import { useState, useEffect } from 'react'
import { FaArrowRight, FaPlay, FaBuilding, FaUsers, FaChartLine, FaStar } from 'react-icons/fa'
import { MdBusiness, MdGroups, MdTrendingUp, MdLocationCity, MdOutlineBusinessCenter } from 'react-icons/md'
import Link from 'next/link'

export default function ModernHero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState('right')

  const slides = [
    {
      id: 1,
      title: "Votre réussite, notre mission",
      subtitle: "OMEGA MULTI SERVICES | SARLU",
      description: "Solutions globales et intégrées pour les particuliers, entreprises et institutions en République Démocratique du Congo. Une approche moderne et multisectorielle.",
      cta1: "Découvrir nos services",
      cta2: "Nous contacter",
      stats: "10+ services spécialisés"
    },
    {
      id: 2,
      title: "Solutions & Innovation",
      subtitle: "De l'idée à la réalisation",
      description: "Du tourisme à l'immobilier, du commerce aux solutions numériques. Nous accompagnons vos projets avec expertise, proximité et excellence dans tous les secteurs.",
      cta1: "Voir nos réalisations",
      cta2: "Demander un devis",
      stats: "2 bureaux (Kinshasa & Kolwezi)"
    },
    {
      id: 3,
      title: "Partenaire de confiance",
      subtitle: "99 ans d'engagement",
      description: "Une entreprise congolaise bâtie pour durer, avec une vision long terme et l'ambition de devenir la référence en RDC et à l'international.",
      cta1: "Notre histoire",
      cta2: "Rejoignez-nous",
      stats: "99 années d'engagement"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      goToNextSlide()
    }, 6000)
    return () => clearInterval(interval)
  }, [currentSlide])

  const goToNextSlide = () => {
    setDirection('right')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setTimeout(() => {
        setIsAnimating(false)
      }, 50)
    }, 500)
  }

  const goToPrevSlide = () => {
    setDirection('left')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
      setTimeout(() => {
        setIsAnimating(false)
      }, 50)
    }, 500)
  }

  const handleSlideChange = (index: number) => {
    if (index === currentSlide) return
    setDirection(index > currentSlide ? 'right' : 'left')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setTimeout(() => {
        setIsAnimating(false)
      }, 50)
    }, 500)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Animations basées sur la direction
  const getAnimationClasses = (element: string) => {
    if (!isAnimating) {
      switch (element) {
        case 'title':
          return 'animate-zoomIn'
        case 'subtitle':
          return 'animate-fadeIn'
        case 'description':
          return 'animate-slideUp'
        case 'stats':
          return 'animate-fadeInBlur'
        case 'buttons':
          return 'animate-slideUp'
        default:
          return ''
      }
    } else {
      return direction === 'right' ? 'opacity-0 translate-x-20' : 'opacity-0 -translate-x-20'
    }
  }

  return (
    <section className="relative h-[100vh] md:h-[85vh] overflow-hidden pt-16 md:pt-0">
      {/* Navigation arrows */}
      <button 
        onClick={goToPrevSlide}
        className="absolute left-4 top-1/2 z-20 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        aria-label="Slide précédent"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button 
        onClick={goToNextSlide}
        className="absolute right-4 top-1/2 z-20 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
        aria-label="Slide suivant"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Foreground coloré avec opacité 60% */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(rgba(${
            currentSlide === 0 ? '36, 46, 93' : 
            currentSlide === 1 ? '42, 175, 229' : 
            '225, 10, 23'
          }, 0.6), rgba(${
            currentSlide === 0 ? '36, 46, 93' : 
            currentSlide === 1 ? '42, 175, 229' : 
            '225, 10, 23'
          }, 0.6)), url('/images/${
            currentSlide === 0 ? 'slide-01' : 
            currentSlide === 1 ? 'silde-02' : 
            'slide-03'
          }.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 1s ease-in-out'
        }}
      ></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="flex flex-col items-center justify-center h-[100vh] md:h-[85vh] py-16 text-white">
          
          {/* Contenu textuel centré */}
          <div className="space-y-6 md:space-y-8 max-w-3xl text-center mt-16 md:mt-0">
            {/* Badge */}
            <div className="inline-flex items-center bg-[#242E5D] rounded-full px-4 py-2 text-sm font-medium text-white">
              <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
              SARLU • République Démocratique du Congo
            </div>

            {/* Titre principal */}
            <div className="space-y-4">
              <h1 
                className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight transition-all duration-500 ${getAnimationClasses('title')}`}
              >
                {slides[currentSlide].title}
              </h1>
              <h2 
                className={`text-xl lg:text-2xl font-semibold text-white/90 transition-all duration-500 ${getAnimationClasses('subtitle')}`}
              >
                {slides[currentSlide].subtitle}
              </h2>
            </div>

            {/* Description */}
            <p 
              className={`text-base sm:text-lg lg:text-xl text-white/80 leading-relaxed transition-all duration-500 ${getAnimationClasses('description')}`}
            >
              {slides[currentSlide].description}
            </p>

            {/* Stats badge */}
            <div 
              className={`inline-flex items-center bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4 border border-white/20 transition-all duration-500 ${getAnimationClasses('stats')}`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <MdBusiness className="text-white text-xl" />
                </div>
                <div>
                  <div className="font-semibold text-white">{slides[currentSlide].stats}</div>
                  <div className="text-sm text-white/70">Excellence & proximité</div>
                </div>
              </div>
            </div>

            {/* Boutons CTA */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-500 ${getAnimationClasses('buttons')}`}
            >
              <Link
                href="/services"
                className="group inline-flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 border border-white/30"
              >
                {slides[currentSlide].cta1}
                <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center bg-white text-gray-900 hover:bg-white/90 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
              >
                {slides[currentSlide].cta2}
              </Link>
            </div>

            {/* Navigation slides */}
            <div className="flex items-center justify-center space-x-4 pt-8">
              <div className="flex space-x-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleSlideChange(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-white scale-125'
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
              <div className="text-sm text-white/70">
                {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('stats-section')}
          className="text-white hover:text-white/80 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  )
}