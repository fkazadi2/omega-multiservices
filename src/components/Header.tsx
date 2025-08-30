'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Logo from './Logo'
import NavMenu from './NavMenu'
import { FaAngleDown, FaAngleUp } from 'react-icons/fa'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Fermer le menu mobile lors du changement de page
  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsMobileServicesOpen(false)
  }, [pathname])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
      setIsMobileServicesOpen(false)
    }
  }
  
  // Liste des services avec leurs chemins (copié de NavMenu)
  const services = [
    { name: "Tourisme & Voyages", path: "/services/tourisme" },
    { name: "Mobilité & Transport", path: "/services/mobilite" },
    { name: "Commerce Général", path: "/services/commerce" },
    { name: "Fournitures & Consommables", path: "/services/fournitures" },
    { name: "Événementiel", path: "/services/evenementiel" },
    { name: "Solutions Numériques", path: "/services/solutions-numeriques" },
    { name: "Entrepreneuriat", path: "/services/entrepreneuriat" },
    { name: "Accès au Financement", path: "/services/financement" },
    { name: "Immobilier", path: "/services/immobilier" },
    { name: "Ressources Humaines", path: "/services/ressources-humaines" }
  ]

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300"
      style={{ boxShadow: isScrolled ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none' }}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Logo 
            variant="dark"
            width={110}
            height={110}
            showText={false}
          />

          {/* Desktop Menu avec sous-menu pour les services */}
          <NavMenu isScrolled={isScrolled} />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#242E5D]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4 animate-fadeIn">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/"
                className="text-[#242E5D] hover:text-omega-accent transition-colors text-left relative group"
              >
                <span>Accueil</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
              </Link>
              
              <Link 
                href="/a-propos"
                className="text-[#242E5D] hover:text-omega-accent transition-colors text-left relative group"
              >
                <span>À propos</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
              </Link>
              
              {/* Menu déroulant Services pour mobile */}
              <div className="relative">
                <button 
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                  className="text-[#242E5D] hover:text-omega-accent transition-colors text-left relative group w-full flex items-center justify-between"
                >
                  <div className="flex items-center">
                    <span>Services</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
                  </div>
                  {isMobileServicesOpen ? (
                    <FaAngleUp className="ml-1 text-xs" />
                  ) : (
                    <FaAngleDown className="ml-1 text-xs" />
                  )}
                </button>
                
                {/* Sous-menu services mobile */}
                {isMobileServicesOpen && (
                  <div className="pl-4 mt-2 space-y-2 border-l-2 border-gray-100 animate-slideInRight">
                    <Link 
                      href="/services"
                      className="block py-1 text-[#242E5D] hover:text-omega-accent transition-colors text-sm font-medium"
                    >
                      Tous nos services
                    </Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    {services.map((service, index) => {
                      // Déterminer l'image correspondante (si disponible)
                      const serviceSlug = service.path.split('/').pop()
                      let imagePath = ''
                      
                      if (serviceSlug === 'tourisme') imagePath = '/images/services/voyage.jpg'
                      else if (serviceSlug === 'mobilite') imagePath = '/images/services/transport.jpg'
                      else if (serviceSlug === 'commerce') imagePath = '/images/services/commerce.jpg'
                      else if (serviceSlug === 'fournitures') imagePath = '/images/services/fournitures.jpg'
                      else if (serviceSlug === 'evenementiel') imagePath = '/images/services/Events.jpg'
                      else if (serviceSlug === 'solutions-numeriques') imagePath = '/images/services/solutions-numeriques.jpg'
                      
                      return (
                        <Link 
                          key={index}
                          href={service.path}
                          className="flex items-center py-1 text-[#242E5D] hover:text-omega-accent transition-colors text-sm group"
                        >
                          {imagePath && (
                            <div className="w-6 h-6 rounded-full overflow-hidden mr-2 flex-shrink-0 border border-gray-200">
                              <img 
                                src={imagePath} 
                                alt={service.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                              />
                            </div>
                          )}
                          <span>{service.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
              
              <Link 
                href="/contact"
                className="text-[#242E5D] hover:text-omega-accent transition-colors text-left relative group"
              >
                <span>Contact</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
              </Link>
              
              <Link 
                href="/contact"
                className="bg-gradient-bg-red hover:opacity-90 text-white px-6 py-2 rounded-lg transition-colors text-center"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}