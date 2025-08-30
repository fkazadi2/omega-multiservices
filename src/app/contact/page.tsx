'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa'
import { MdLocationCity, MdBusiness } from 'react-icons/md'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
    location: 'kinshasa'
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simuler l'envoi
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    alert('Merci pour votre message ! Nous vous recontacterons dans les plus brefs délais.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: '',
      message: '',
      location: 'kinshasa'
    })
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Contactez-<span className="text-omega-turquoise-start">nous</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Prêt à transformer vos projets en réalité ? Notre équipe est à votre écoute 
              pour vous accompagner dans tous vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Informations de contact */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Nos coordonnées</h2>
              
              {/* Kinshasa */}
              <div className="bg-white rounded-2xl p-8 shadow-omega mb-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                    <MdLocationCity className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">Siège Social - Kinshasa</h3>
                    <p className="text-gray-600 mb-1">15, Avenue Buburu</p>
                    <p className="text-gray-600 mb-1">Commune de Kalamu</p>
                    <p className="text-gray-600">République Démocratique du Congo</p>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <FaPhone className="text-omega-primary" />
                    <div>
                      <div className="text-sm text-gray-500">Téléphone</div>
                      <a href="tel:+243892726774" className="text-omega-primary hover:text-omega-secondary font-semibold">
                        +243 892 726 774
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FaWhatsapp className="text-green-500" />
                    <div>
                      <div className="text-sm text-gray-500">WhatsApp</div>
                      <a href="https://wa.me/243892726774" className="text-green-500 hover:text-green-600 font-semibold">
                        +243 892 726 774
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kolwezi */}
              <div className="bg-white rounded-2xl p-8 shadow-omega mb-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 gradient-bg-turquoise rounded-xl flex items-center justify-center flex-shrink-0">
                    <MdBusiness className="text-white text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">Succursale - Kolwezi</h3>
                    <p className="text-gray-600 mb-1">Avenue Alain Ngwej</p>
                    <p className="text-gray-600 mb-1">Réf : Coin Thierry Sambumba Q/RVA</p>
                    <p className="text-gray-600">Kolwezi, RDC</p>
                  </div>
                </div>
              </div>

              {/* Contact général */}
              <div className="bg-white rounded-2xl p-8 shadow-omega mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Contact général</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <FaEnvelope className="text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Email</div>
                      <a href="mailto:contact.o@omega-multiservices.com" className="text-omega-primary hover:text-omega-secondary font-semibold">
                        contact.o@omega-multiservices.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                      <FaMapMarkerAlt className="text-purple-600" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Site Web</div>
                      <span className="text-gray-700 font-semibold">www.omega-multiservices.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Horaires */}
              <div className="bg-white rounded-2xl p-8 shadow-omega">
                <div className="flex items-center space-x-4 mb-6">
                  <FaClock className="text-2xl text-omega-accent" />
                  <h3 className="text-xl font-semibold text-gray-900">Horaires d'ouverture</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Lundi - Vendredi</span>
                    <span className="font-semibold text-gray-900">8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600">Samedi</span>
                    <span className="font-semibold text-gray-900">9h00 - 15h00</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Dimanche</span>
                    <span className="font-semibold text-red-500">Fermé</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="bg-white rounded-2xl p-8 shadow-omega">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Localisation preference */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vous préférez être contacté par notre bureau de :
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="location"
                        value="kinshasa"
                        checked={formData.location === 'kinshasa'}
                        onChange={handleChange}
                        className="text-omega-primary"
                      />
                      <span className="ml-3 font-medium">Kinshasa</span>
                    </label>
                    <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="radio"
                        name="location"
                        value="kolwezi"
                        checked={formData.location === 'kolwezi'}
                        onChange={handleChange}
                        className="text-omega-primary"
                      />
                      <span className="ml-3 font-medium">Kolwezi</span>
                    </label>
                  </div>
                </div>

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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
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
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
                      placeholder="+243 XXX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise (optionnel)
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service d'intérêt
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
                  >
                    <option value="">Sélectionnez un service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                    <option value="autre">Autre (précisez dans le message)</option>
                  </select>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all resize-none"
                    placeholder="Décrivez votre projet, vos besoins ou vos questions..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                    isSubmitting 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-omega-primary hover:bg-omega-secondary text-white'
                  }`}
                >
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action final */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center bg-gray-50 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              ✨ En choisissant OMEGA MULTI SERVICES SARLU
            </h2>
            <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed mb-8">
              Vous faites le choix d'un partenaire global, capable d'accompagner vos projets personnels, 
              professionnels et institutionnels, avec une approche innovante, fiable et résolument tournée vers l'avenir.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+243892726774"
                className="bg-omega-accent hover:bg-omega-red-end text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Appelez-nous maintenant
              </a>
              <a 
                href="mailto:contact.o@omega-multiservices.com"
                className="bg-omega-secondary hover:bg-omega-turquoise-end text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Envoyez un email
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
