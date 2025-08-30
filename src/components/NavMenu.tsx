'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { FaAngleDown, FaAngleUp } from 'react-icons/fa'

interface NavMenuProps {
  isScrolled: boolean
}

export default function NavMenu({ isScrolled }: NavMenuProps) {
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Ferme le menu déroulant quand on clique ailleurs
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Liste des services avec leurs chemins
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

  // Vérifie si le chemin actuel est une page de service
  const isServicePage = services.some(service => pathname === service.path) || pathname === '/services'

  return (
    <div className="hidden md:flex items-center space-x-8">
      <Link 
        href="/"
        className={`text-[#242E5D] transition-colors relative group ${
          pathname === '/' ? 'font-semibold' : ''
        }`}
      >
        <div className="flex flex-col items-center">
          <span>Accueil</span>
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
        </div>
      </Link>
      
      <Link 
        href="/a-propos"
        className={`text-[#242E5D] transition-colors relative group ${
          pathname === '/a-propos' ? 'font-semibold' : ''
        }`}
      >
        <div className="flex flex-col items-center">
          <span>À propos</span>
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
        </div>
      </Link>
      
      {/* Menu déroulant Services */}
      <div className="relative" ref={dropdownRef}>
        <button 
          onClick={() => setIsServicesOpen(!isServicesOpen)}
          className={`flex items-center text-[#242E5D] transition-colors relative group ${
            isServicePage ? 'font-semibold' : ''
          }`}
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center">
              <span>Services</span>
              {isServicesOpen ? (
                <FaAngleUp className="ml-1 text-xs" />
              ) : (
                <FaAngleDown className="ml-1 text-xs" />
              )}
            </div>
            <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
          </div>
        </button>
        
        {/* Dropdown menu */}
        {isServicesOpen && (
          <div className="absolute left-0 mt-4 w-64 bg-white rounded-lg shadow-xl py-2 z-50">
            <Link 
              href="/services"
              className={`block px-4 py-2 hover:bg-gray-50 ${pathname === '/services' ? 'text-[#242E5D] font-semibold' : 'text-[#242E5D]'}`}
            >
              Tous nos services
            </Link>
            <div className="border-t border-gray-100 my-1"></div>
            {services.map((service, index) => (
              <Link 
                key={index}
                href={service.path}
                className={`block px-4 py-2 hover:bg-gray-50 ${pathname === service.path ? 'text-[#242E5D] font-semibold' : 'text-[#242E5D]'}`}
              >
                {service.name}
              </Link>
            ))}
          </div>
        )}
      </div>
      
      <Link 
        href="/contact"
        className={`text-[#242E5D] transition-colors relative group ${
          pathname === '/contact' ? 'font-semibold' : ''
        }`}
      >
        <div className="flex flex-col items-center">
          <span>Contact</span>
          <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-gradient-bg-red group-hover:w-full transition-all duration-300"></span>
        </div>
      </Link>
      
      <Link 
        href="/contact"
        className="gradient-bg-red hover:opacity-90 text-white px-6 py-2 rounded-lg transition-colors"
      >
        Nous contacter
      </Link>
    </div>
  )
}