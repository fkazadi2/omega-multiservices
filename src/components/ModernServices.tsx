import Link from 'next/link'
import { FaArrowRight, FaPlane, FaCar, FaGlobe, FaCalendarAlt, FaLaptop, FaHome, FaUsers, FaLightbulb, FaHandshake } from 'react-icons/fa'
import { MdBusiness, MdPeople, MdAttachMoney, MdInventory, MdVerified, MdSecurity, MdStar } from 'react-icons/md'

export default function ModernServices() {
  const services = [
    {
      icon: <FaPlane className="text-2xl" />,
      title: "Tourisme & Voyages",
      description: "Organisation de séjours et voyages d'affaires avec assistance complète",
      features: ["Voyages d'affaires", "Séjours organisés", "Assistance administrative"],
      image: "/images/services/voyage.jpg"
    },
    {
      icon: <FaCar className="text-2xl" />,
      title: "Mobilité & Transport",
      description: "Location et vente de véhicules adaptés à tous les besoins",
      features: ["Location véhicules", "Vente automobile", "Solutions entreprises"],
      image: "/images/services/transport.jpg"
    },
    {
      icon: <FaGlobe className="text-2xl" />,
      title: "Commerce Général",
      description: "Import-export et distribution de produits variés",
      features: ["Import/Export", "Distribution", "Approvisionnement"],
      image: "/images/services/commerce.jpg"
    },
    {
      icon: <MdInventory className="text-2xl" />,
      title: "Fournitures & Consommables",
      description: "Produits de bureau et équipements professionnels",
      features: ["Produits bureau", "Équipements", "Consommables"],
      image: "/images/services/fournitures.jpg"
    },
    {
      icon: <FaCalendarAlt className="text-2xl" />,
      title: "Événementiel",
      description: "Conception et organisation d'événements mémorables",
      features: ["Événements privés", "Corporate", "Gestion complète"],
      image: "/images/services/Events.jpg"
    },
    {
      icon: <FaLaptop className="text-2xl" />,
      title: "Solutions Numériques",
      description: "Développement et transformation digitale",
      features: ["Développement web", "Transition digitale", "Formation"],
      image: "/images/services/solutions-numeriques.jpg"
    }
  ]

  return (
    <>
      {/* Section Services avec fond bleu turquoise */}
      <section className="py-20 bg-services-gradient">
        <div className="container mx-auto px-4">
          {/* En-tête */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Nos Services d'<span className="text-[#242E5D]">Excellence</span>
            </h2>
            <p className="text-xl text-white leading-relaxed">
              Une expertise complète pour accompagner votre entreprise à chaque étape de son développement
            </p>
          </div>

          {/* Grille des services */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden">
                {/* Image de service */}
                <div className="aspect-[16/9] relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                        {service.icon}
                      </div>
                      <h4 className="font-medium text-sm">{service.title}</h4>
                    </div>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-omega-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-omega-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href="/services"
                    className="inline-flex items-center text-omega-primary hover:text-omega-secondary font-semibold transition-colors group"
                  >
                    En savoir plus
                    <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform text-sm" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Services additionnels */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Nos autres domaines d'expertise
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                    <MdBusiness className="text-omega-primary text-xl" />
                    <span className="font-medium text-gray-700">Entrepreneuriat</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                    <MdAttachMoney className="text-omega-secondary text-xl" />
                    <span className="font-medium text-gray-700">Financement</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                    <FaHome className="text-omega-accent text-xl" />
                    <span className="font-medium text-gray-700">Immobilier</span>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-xl">
                    <MdPeople className="text-omega-primary text-xl" />
                    <span className="font-medium text-gray-700">Ressources Humaines</span>
                  </div>
                </div>
              </div>

              {/* Image services complémentaires - collage */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden relative">
                <div className="grid grid-cols-2 grid-rows-2 h-full">
                  <div className="relative overflow-hidden">
                    <img src="/images/services/commerce.jpg" alt="Commerce" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img src="/images/services/transport.jpg" alt="Transport" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img src="/images/services/fournitures.jpg" alt="Fournitures" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img src="/images/services/Events.jpg" alt="Événements" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                    <h4 className="text-lg font-semibold text-gray-900">
                      Services Complémentaires
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi choisir OMEGA avec fond blanc */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Pourquoi choisir OMEGA */}
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-8">
              Pourquoi Choisir OMEGA Multi Services ?
            </h3>
            <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
              Notre différence fait votre réussite
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <FaUsers className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Proximité & Disponibilité</h4>
                <p className="text-gray-600 leading-relaxed">
                  Une équipe à votre écoute, disponible et réactive pour répondre à vos besoins en temps réel.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 gradient-bg-turquoise rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <FaLightbulb className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Expertise Pluridisciplinaire</h4>
                <p className="text-gray-600 leading-relaxed">
                  Des compétences variées et complémentaires pour un accompagnement global de votre entreprise.
                </p>
              </div>
              <div className="text-center group">
                <div className="w-20 h-20 gradient-bg-red rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  <MdVerified className="text-white text-3xl" />
                </div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Confidentialité & Indépendance</h4>
                <p className="text-gray-600 leading-relaxed">
                  Une totale confidentialité et une indépendance garanties pour sécuriser vos informations.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <div className="gradient-bg-red rounded-2xl shadow-lg p-12 text-white">
              <h3 className="text-3xl font-bold mb-6">
                Prêt à transformer votre entreprise ?
              </h3>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Rejoignez les nombreuses entreprises qui nous font confiance pour leur accompagnement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  href="/contact"
                  className="bg-white text-[#E10A17] hover:bg-white/90 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Prendre rendez-vous
                </Link>
                <Link 
                  href="/services"
                  className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300"
                >
                  Découvrir nos services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}