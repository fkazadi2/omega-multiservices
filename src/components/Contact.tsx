'use client'

import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Ici vous pouvez ajouter la logique d'envoi du formulaire
    console.log('Formulaire soumis:', formData)
    alert('Merci pour votre message ! Nous vous recontacterons bientôt.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Contactez-<span className="text-gradient">nous</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Prêt à transformer vos projets en réalité ? Notre équipe est à votre écoute 
            pour vous accompagner dans tous vos besoins.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Nos coordonnées</h3>
            
            {/* Kinshasa */}
            <div className="bg-white rounded-2xl p-8 shadow-omega mb-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🏢</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Siège Social - Kinshasa</h4>
                  <p className="text-gray-600">15, Avenue Buburu, Commune de Kalamu</p>
                  <p className="text-gray-600">République Démocratique du Congo</p>
                </div>
              </div>
            </div>

            {/* Kolwezi */}
            <div className="bg-white rounded-2xl p-8 shadow-omega mb-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🏪</span>
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Succursale - Kolwezi</h4>
                  <p className="text-gray-600">Av. Alain Ngwej</p>
                  <p className="text-gray-600">Réf : Coin Thierry Sambumba Q/RVA</p>
                </div>
              </div>
            </div>

            {/* Contact direct */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <span className="text-green-600 text-xl">📞</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Téléphone</div>
                  <a href="tel:+243892726774" className="text-omega-primary hover:text-omega-secondary transition-colors">
                    +243 892 726 774
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <span className="text-blue-600 text-xl">📧</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Email</div>
                  <a href="mailto:contact.o@omega-multiservices.com" className="text-omega-primary hover:text-omega-secondary transition-colors">
                    contact.o@omega-multiservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <span className="text-purple-600 text-xl">🌐</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Site Web</div>
                  <span className="text-gray-600">www.omega-multiservices.com</span>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-white rounded-2xl p-8 shadow-omega mt-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Horaires d'ouverture</h4>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="font-medium">8h00 - 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="font-medium">9h00 - 15h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="font-medium text-red-500">Fermé</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="bg-white rounded-2xl p-8 shadow-omega">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Envoyez-nous un message</h3>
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
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all"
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-omega-primary focus:border-transparent transition-all resize-none"
                  placeholder="Décrivez votre projet ou votre besoin..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-omega-primary hover:bg-omega-secondary text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>

        {/* Call to action final */}
        <div className="text-center mt-16 bg-white rounded-2xl p-8 shadow-omega">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            ✨ En choisissant OMEGA MULTI SERVICES SARLU
          </h3>
          <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed">
            Vous faites le choix d'un partenaire global, capable d'accompagner vos projets personnels, 
            professionnels et institutionnels, avec une approche innovante, fiable et résolument tournée vers l'avenir.
          </p>
        </div>
      </div>
    </section>
  )
}
