import Link from 'next/link'
import { FaPlane, FaCar, FaGlobe, FaCalendarAlt, FaLaptop, FaHome } from 'react-icons/fa'
import { MdBusiness, MdPeople, MdAttachMoney, MdArrowForward } from 'react-icons/md'

export default function ServicesSummary() {
  const services = [
    {
      icon: <FaPlane className="text-3xl" />,
      title: "Tourisme & Voyages",
      description: "Organisation de séjours et voyages d'affaires",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaCar className="text-3xl" />,
      title: "Mobilité & Transport",
      description: "Location et vente de véhicules",
      gradient: "gradient-bg"
    },
    {
      icon: <FaGlobe className="text-3xl" />,
      title: "Commerce Général",
      description: "Import/Export et distribution",
      gradient: "gradient-bg-red"
    },
    {
      icon: <FaCalendarAlt className="text-3xl" />,
      title: "Événementiel",
      description: "Conception et organisation d'événements",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaLaptop className="text-3xl" />,
      title: "Solutions Numériques",
      description: "Développement et transition digitale",
      gradient: "gradient-bg"
    },
    {
      icon: <MdBusiness className="text-3xl" />,
      title: "Entrepreneuriat",
      description: "Accompagnement à la création d'entreprise",
      gradient: "gradient-bg-red"
    }
  ]

  const additionalServices = [
    "Fournitures & Consommables",
    "Accès au Financement", 
    "Immobilier",
    "Ressources Humaines"
  ]

  return (
    <section id="services-summary" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nos <span className="text-gradient-turquoise">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Une large gamme de services pour répondre à tous vos besoins 
            personnels et professionnels
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-omega-secondary to-omega-accent mx-auto rounded-full"></div>
        </div>

        {/* Services principaux */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-omega card-hover border border-gray-100 group relative overflow-hidden"
            >
              {/* Background gradient subtle */}
              <div className={`absolute top-0 right-0 w-20 h-20 ${service.gradient} opacity-5 rounded-bl-full`}></div>
              
              <div className={`w-16 h-16 ${service.gradient} rounded-2xl flex items-center justify-center mb-6 text-white transform group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-omega-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Services additionnels */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Nos autres domaines d'expertise</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-3 h-3 bg-omega-accent rounded-full mx-auto mb-2"></div>
                <span className="text-gray-700 font-medium">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Avantages */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🎯</span>
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-3">Solutions Intégrées</h4>
            <p className="text-gray-600">
              Une approche globale qui couvre tous vos besoins en un seul endroit
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 gradient-bg-turquoise rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">⚡</span>
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-3">Réactivité</h4>
            <p className="text-gray-600">
              Des délais respectés et une réactivité optimale pour tous vos projets
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 gradient-bg-red rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🏆</span>
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-3">Excellence</h4>
            <p className="text-gray-600">
              Un standard de qualité élevé dans tous nos domaines d'intervention
            </p>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-6">
            Besoin d'un service personnalisé ?
          </h3>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est à votre disposition pour étudier vos besoins spécifiques 
            et vous proposer des solutions sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/services"
              className="inline-flex items-center bg-omega-secondary hover:bg-omega-turquoise-end text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 group"
            >
              Voir tous nos services
              <MdArrowForward className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact"
              className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
