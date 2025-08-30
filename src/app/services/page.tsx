'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { FaPlane, FaCar, FaGlobe, FaClipboardList, FaCalendarAlt, FaLaptop, FaRocket, FaDollarSign, FaHome, FaUsers, FaArrowRight } from 'react-icons/fa'
import { MdBusiness, MdInventory } from 'react-icons/md'

export default function ServicesPage() {
  const services = [
    {
      icon: <FaPlane className="text-3xl" />,
      title: "Tourisme & Voyages",
      description: "Organisation de séjours et voyages d'affaires avec assistance complète",
      path: "/services/tourisme",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaCar className="text-3xl" />,
      title: "Mobilité & Transport",
      description: "Location et vente de véhicules adaptés à tous les besoins",
      path: "/services/mobilite",
      gradient: "gradient-bg"
    },
    {
      icon: <FaGlobe className="text-3xl" />,
      title: "Commerce Général",
      description: "Import-export et distribution de produits variés",
      path: "/services/commerce",
      gradient: "gradient-bg-red"
    },
    {
      icon: <MdInventory className="text-3xl" />,
      title: "Fournitures & Consommables",
      description: "Produits de bureau et équipements professionnels",
      path: "/services/fournitures",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaCalendarAlt className="text-3xl" />,
      title: "Événementiel",
      description: "Conception et organisation d'événements mémorables",
      path: "/services/evenementiel",
      gradient: "gradient-bg"
    },
    {
      icon: <FaLaptop className="text-3xl" />,
      title: "Solutions Numériques",
      description: "Développement et transformation digitale",
      path: "/services/solutions-numeriques",
      gradient: "gradient-bg-red"
    },
    {
      icon: <FaRocket className="text-3xl" />,
      title: "Entrepreneuriat",
      description: "Accompagnement à la création et au développement d'entreprise",
      path: "/services/entrepreneuriat",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaDollarSign className="text-3xl" />,
      title: "Accès au Financement",
      description: "Conseil et facilitation pour l'accès au crédit bancaire",
      path: "/services/financement",
      gradient: "gradient-bg"
    },
    {
      icon: <FaHome className="text-3xl" />,
      title: "Immobilier",
      description: "Facilitation de transactions et accompagnement immobilier",
      path: "/services/immobilier",
      gradient: "gradient-bg-red"
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: "Ressources Humaines",
      description: "Recrutement et mise à disposition de profils qualifiés",
      path: "/services/ressources-humaines",
      gradient: "gradient-bg-turquoise"
    }
  ]

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Nos <span className="text-omega-turquoise-start">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              OMEGA MULTI SERVICES met à votre disposition une large gamme de services 
              pour répondre à tous vos besoins personnels et professionnels.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link 
                key={index}
                href={service.path}
                className="bg-white rounded-2xl p-8 shadow-omega hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 ${service.gradient} rounded-2xl flex items-center justify-center mb-6 text-white transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-omega-primary transition-colors flex items-center justify-between">
                  {service.title}
                  <FaArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity text-omega-primary" />
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi nous choisir */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Pourquoi choisir OMEGA MULTI SERVICES ?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Notre approche intégrée et notre expertise multisectorielle font notre différence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MdBusiness className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Solutions intégrées</h3>
              <p className="text-gray-600">
                Une approche globale qui couvre tous vos besoins en un seul endroit
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 gradient-bg-turquoise rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FaUsers className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Équipe experte</h3>
              <p className="text-gray-600">
                Des professionnels qualifiés dans chaque domaine d'activité
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 gradient-bg-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FaRocket className="text-white text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Innovation constante</h3>
              <p className="text-gray-600">
                Des solutions modernes et adaptées aux défis actuels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Besoin d'un service personnalisé ?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Notre équipe est à votre disposition pour étudier vos besoins spécifiques 
            et vous proposer des solutions sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/contact"
              className="gradient-bg-red hover:opacity-90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Nous contacter
            </Link>
            <Link 
              href="/a-propos"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-white/30"
            >
              En savoir plus sur nous
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}