'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { FaArrowRight, FaArrowLeft, FaCheckCircle } from 'react-icons/fa'
import { ReactNode } from 'react'

interface ServicePageProps {
  title: string
  subtitle: string
  description: string
  icon: ReactNode
  features: string[]
  benefits: { title: string; description: string; icon: ReactNode }[]
  process: { step: number; title: string; description: string }[]
  relatedServices: { name: string; path: string }[]
  imagePlaceholder: string
  gradient: string
}

export default function ServicePageTemplate({
  title,
  subtitle,
  description,
  icon,
  features,
  benefits,
  process,
  relatedServices,
  imagePlaceholder,
  gradient = "gradient-bg"
}: ServicePageProps) {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className={`pt-32 pb-20 ${gradient} text-white`}>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  {icon}
                </div>
                <Link 
                  href="/services" 
                  className="text-white/80 hover:text-white flex items-center transition-colors"
                >
                  <FaArrowLeft className="mr-2" /> Tous nos services
                </Link>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                {title}
              </h1>
              <h2 className="text-xl lg:text-2xl text-white/90 font-light mb-6">
                {subtitle}
              </h2>
              <p className="text-lg text-white/80 leading-relaxed max-w-2xl">
                {description}
              </p>
            </div>
            
            {/* Espace pour image */}
            <div className="relative">
              <div className="aspect-[4/3] bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    {icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Image: {title}
                  </h3>
                  <p className="text-sm text-white/70">
                    {imagePlaceholder}
                  </p>
                </div>
              </div>
              
              {/* Badge flottant */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-omega-accent">10+</div>
                  <div className="text-xs text-gray-500">Ans d'expérience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Caractéristiques */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Espace pour image */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-omega-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    {icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">
                    Image: Caractéristiques
                  </h3>
                  <p className="text-sm text-gray-500">
                    Illustration des caractéristiques du service
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Nos services <span className="text-gradient">{title}</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  OMEGA MULTI SERVICES vous propose une gamme complète de solutions adaptées à vos besoins spécifiques.
                </p>
              </div>
              
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 text-omega-primary mt-0.5">
                      <FaCheckCircle className="w-full h-full" />
                    </div>
                    <div>
                      <p className="text-gray-700 font-medium">{feature}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link 
                href="/contact" 
                className="inline-flex items-center bg-omega-primary hover:bg-omega-primary-light text-white px-6 py-3 rounded-lg font-semibold transition-colors group"
              >
                Demander un devis
                <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Les avantages de nos services
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez pourquoi choisir OMEGA MULTI SERVICES pour vos besoins en {title.toLowerCase()}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-omega">
                <div className={`w-16 h-16 ${index % 3 === 0 ? 'gradient-bg' : index % 3 === 1 ? 'gradient-bg-turquoise' : 'gradient-bg-red'} rounded-2xl flex items-center justify-center mb-6 text-white`}>
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre processus */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Notre processus
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Une approche méthodique et professionnelle pour garantir des résultats optimaux
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {process.map((step, index) => (
              <div key={index} className="relative">
                {/* Ligne de connexion */}
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/4 right-0 w-full h-0.5 bg-gray-200 z-0"></div>
                )}
                
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm relative z-10">
                  <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-lg mb-6">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services associés */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Services associés
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez nos autres services qui pourraient vous intéresser
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {relatedServices.map((service, index) => (
              <Link 
                key={index} 
                href={service.path}
                className="bg-white rounded-2xl p-8 shadow-omega hover:shadow-lg transition-shadow group"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-omega-primary transition-colors flex items-center justify-between">
                  {service.name}
                  <FaArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Notre équipe d'experts est à votre disposition pour étudier vos besoins 
            et vous proposer des solutions personnalisées.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/contact"
              className="gradient-bg-red hover:opacity-90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Nous contacter
            </Link>
            <Link 
              href="/services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-white/30"
            >
              Voir tous nos services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
