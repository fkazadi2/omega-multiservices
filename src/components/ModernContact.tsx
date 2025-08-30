'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import { MdLocationCity, MdBusiness } from 'react-icons/md'

export default function ModernContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const services = [
    "Tourisme & Voyages",
    "Mobilité & Transport", 
    "Commerce Général",
    "Fournitures & Consommables",
    "Événementiel",
    "Solutions Numériques",
    "Entrepreneuriat",
    "Accès au Financement",
    "Immobilier",
    "Ressources Humaines"
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Merci pour votre message ! Nous vous recontacterons bientôt.')
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* En-tête */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Contactez-<span className="text-omega-primary">nous</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Prêt à transformer vos projets en réalité ? Notre équipe est à votre écoute.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Informations de contact */}
          <div className="space-y-8">
            {/* Nos adresses */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Nos adresses</h3>
              
              {/* Kinshasa */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-6">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <MdLocationCity className="text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">Kinshasa</h4>
                    <p className="text-gray-600">Av. Buburu, Q. Royal C/Gombe</p>
                  </div>
                </div>
              </div>

              {/* Kolwezi */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 gradient-bg-turquoise rounded-xl flex items-center justify-center flex-shrink-0">
                    <MdBusiness className="text-white text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-1">Kolwezi</h4>
                    <p className="text-gray-600">157, Av Mwepu Q/Makutano C/Lubumbashi</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact direct */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-6">Contact direct</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <FaPhone className="text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Téléphone</div>
                    <a href="tel:+243892726774" className="text-omega-primary hover:text-omega-secondary">
                      +243 892 726 774
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FaEnvelope className="text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email</div>
                    <a href="mailto:contact.o@omega-multiservices.com" className="text-omega-primary hover:text-omega-secondary">
                      contact.o@omega-multiservices.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Espace pour image/carte */}
            <div className="aspect-[16/9] bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-omega-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FaMapMarkerAlt className="text-omega-primary text-3xl" />
                </div>
                <h4 className="text-lg font-semibold text-gray-700 mb-2">
                  Carte de localisation
                </h4>
                <p className="text-sm text-gray-500">
                  Plans d'accès aux bureaux de Kinshasa et Kolwezi
                </p>
              </div>
            </div>

            {/* Nos valeurs */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-6">Nos valeurs</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-omega-primary rounded-full"></div>
                  <span className="text-gray-600">Proximité et disponibilité</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-omega-secondary rounded-full"></div>
                  <span className="text-gray-600">Expertise pluridisciplinaire</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-omega-accent rounded-full"></div>
                  <span className="text-gray-600">Écoute et accompagnement sur-mesure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-omega-primary rounded-full"></div>
                  <span className="text-gray-600">Confidentialité et indépendance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-omega-secondary rounded-full"></div>
                  <span className="text-gray-600">Qualité et contrôle permanent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Envoyez-nous un message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all bg-white"
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all bg-white"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all bg-white"
                    placeholder="+243 XXX XXX XXX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service d'intérêt
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Sélectionnez un service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all resize-none bg-white"
                  placeholder="Décrivez votre projet ou votre besoin..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-omega-primary hover:bg-omega-navy-end text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center group"
              >
                Envoyer le message
                <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-20 text-center bg-gray-900 rounded-2xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-6">
            Prêt à démarrer votre projet ?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Rejoignez les nombreuses entreprises qui nous font confiance pour leur accompagnement 
            comptable, fiscal et stratégique.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact"
              className="bg-omega-accent hover:bg-omega-red-end text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300"
            >
              Prendre rendez-vous
            </Link>
            <Link 
              href="/services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 border border-white/30"
            >
              Découvrir nos services
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
