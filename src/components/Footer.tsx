import FooterLogo from './FooterLogo'
import { FaBuilding, FaClock, FaBullseye, FaPhone, FaEnvelope, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: "Accueil", href: "#accueil" },
    { name: "À propos", href: "#apropos" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" }
  ]

  const services = [
    "Tourisme & Voyages",
    "Mobilité & Transport",
    "Commerce Général", 
    "Événementiel",
    "Solutions Numériques",
    "Immobilier"
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''))
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="text-white" style={{background: 'linear-gradient(135deg, #242E5D 0%, #2454A0 100%)'}}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <FooterLogo 
                width={140}
                height={70}
              />
            </div>
            <p className="text-white/90 mb-6 leading-relaxed">
              Votre partenaire de confiance pour des solutions globales et intégrées 
              en République Démocratique du Congo.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <p className="flex items-center"><FaBuilding className="mr-2" /> Entreprise congolaise</p>
              <p className="flex items-center"><FaClock className="mr-2" /> 99 ans d'engagement</p>
              <p className="flex items-center"><FaBullseye className="mr-2" /> Solutions multisectorielles</p>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-omega-gold">Liens rapides</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[#2AAFE5]">Nos services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-gray-300 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-[#2AAFE5]">Contact</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-white mb-2">Kinshasa</h4>
                <p className="text-gray-300 text-sm">
                  15, Avenue Buburu<br />
                  Commune de Kalamu<br />
                  RDC
                </p>
              </div>
              <div>
                <h4 className="font-medium text-white mb-2">Kolwezi</h4>
                <p className="text-gray-300 text-sm">
                  Av. Alain Ngwej<br />
                  Q/RVA
                </p>
              </div>
              <div className="pt-4 space-y-2">
                <a 
                  href="tel:+243892726774" 
                  className="flex items-center text-gray-300 hover:text-white transition-colors"
                >
                  <FaPhone className="mr-2" />
                  +243 892 726 774
                </a>
                <a 
                  href="mailto:contact.o@omega-multiservices.com" 
                  className="flex items-center text-gray-300 hover:text-white transition-colors"
                >
                  <FaEnvelope className="mr-2" />
                  contact.o@omega-multiservices.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-4 items-center">
            {/* Copyright */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © {currentYear} OMEGA MULTI SERVICES SARLU. Tous droits réservés.
              </p>
            </div>

            {/* Réseaux sociaux (placeholder) */}
            <div className="flex justify-center md:justify-end space-x-4">
              <div className="flex space-x-3">
                <div className="w-8 h-8 bg-gray-700 hover:bg-omega-primary rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <FaFacebook className="text-white text-sm" />
                </div>
                <div className="w-8 h-8 bg-gray-700 hover:bg-omega-primary rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <FaTwitter className="text-white text-sm" />
                </div>
                <div className="w-8 h-8 bg-gray-700 hover:bg-omega-primary rounded-full flex items-center justify-center transition-colors cursor-pointer">
                  <FaLinkedin className="text-white text-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message final */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm italic">
            "Une entreprise moderne, multisectorielle et résolument tournée vers l'avenir"
          </p>
        </div>
      </div>
    </footer>
  )
}
