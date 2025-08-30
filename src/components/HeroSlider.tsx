'use client'

import { useState, useEffect } from 'react'
import { FaChevronLeft, FaChevronRight, FaPlay, FaPause } from 'react-icons/fa'
import { MdBusiness, MdGroups, MdTrendingUp } from 'react-icons/md'

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  const slides = [
    {
      id: 1,
      icon: <MdBusiness className="text-6xl mb-6" />,
      title: "OMEGA MULTI SERVICES",
      subtitle: "Votre Partenaire Global en RDC",
      description: "Entreprise congolaise polyvalente installée à Kinshasa et Kolwezi, offrant des solutions intégrées pour les particuliers, entreprises et institutions depuis 99 ans.",
      gradient: "gradient-bg",
      stats: { number: "10+", label: "Services offerts" }
    },
    {
      id: 2,
      icon: <MdGroups className="text-6xl mb-6" />,
      title: "SOLUTIONS INTÉGRÉES",
      subtitle: "De l'Idée à la Réalisation",
      description: "Du tourisme à l'immobilier, du commerce aux solutions numériques, nous accompagnons vos projets avec expertise et professionnalisme dans tous les secteurs.",
      gradient: "gradient-bg-turquoise",
      stats: { number: "2", label: "Villes présentes" }
    },
    {
      id: 3,
      icon: <MdTrendingUp className="text-6xl mb-6" />,
      title: "VISION D'AVENIR",
      subtitle: "Innovation et Excellence",
      description: "Une entreprise moderne tournée vers l'avenir avec l'ambition de devenir la référence en RDC et à l'international grâce à notre approche innovante et fiable.",
      gradient: "gradient-bg-red",
      stats: { number: "99", label: "Années d'engagement" }
    }
  ]

  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isAutoPlay, slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background avec gradient dynamique */}
      <div className={`absolute inset-0 ${slides[currentSlide].gradient} transition-all duration-1000`}></div>
      
      {/* Overlay avec motifs géométriques */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-lg rotate-45 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/3 w-16 h-16 border border-white/25 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 border border-white/15 rounded-lg rotate-12 animate-bounce"></div>
      </div>

      {/* Contenu du slide */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Icône du slide */}
          <div className="flex justify-center text-white/90 animate-fadeIn">
            {slides[currentSlide].icon}
          </div>

          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-8 animate-slideUp">
            <span className="text-orange-300 mr-2">✨</span>
            <span className="text-sm font-medium">SARLU - 99 ans d'engagement</span>
          </div>

          {/* Titre principal */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-slideUp">
            {slides[currentSlide].title}
          </h1>

          {/* Sous-titre */}
          <h2 className="text-2xl md:text-3xl mb-8 text-white/90 font-light animate-slideUp">
            {slides[currentSlide].subtitle}
          </h2>

          {/* Description */}
          <p className="text-lg mb-12 text-white/80 max-w-3xl mx-auto leading-relaxed animate-fadeIn">
            {slides[currentSlide].description}
          </p>

          {/* Statistique du slide */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 inline-block mb-12 animate-fadeIn">
            <div className="text-4xl font-bold text-white mb-2">{slides[currentSlide].stats.number}</div>
            <div className="text-white/80">{slides[currentSlide].stats.label}</div>
          </div>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slideUp">
            <button 
              onClick={() => scrollToSection('services')}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 border border-white/30"
            >
              Découvrir nos services
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-omega-accent hover:bg-red-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Nous contacter
            </button>
          </div>
        </div>
      </div>

      {/* Controls de navigation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex items-center space-x-4">
          {/* Dots indicateurs */}
          <div className="flex space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white scale-125' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          {/* Contrôles */}
          <div className="flex items-center space-x-2 ml-6">
            <button
              onClick={prevSlide}
              className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300"
            >
              <FaChevronLeft className="text-white" />
            </button>
            
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300"
            >
              {isAutoPlay ? <FaPause className="text-white" /> : <FaPlay className="text-white" />}
            </button>
            
            <button
              onClick={nextSlide}
              className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300"
            >
              <FaChevronRight className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 right-8 animate-bounce">
        <button 
          onClick={() => scrollToSection('about-summary')}
          className="text-white/70 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  )
}
