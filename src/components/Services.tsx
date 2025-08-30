export default function Services() {
  const services = [
    {
      icon: "✈️",
      title: "Tourisme & Voyages",
      description: "Organisation de séjours et voyages d'affaires avec assistance aux démarches et accompagnement personnalisé",
      features: ["Voyages d'affaires", "Séjours organisés", "Assistance administrative", "Accompagnement personnalisé"]
    },
    {
      icon: "🚗",
      title: "Mobilité & Transport",
      description: "Location et vente de véhicules pour particuliers et entreprises, adaptés à tous les besoins",
      features: ["Location de véhicules", "Vente automobile", "Solutions entreprises", "Maintenance"]
    },
    {
      icon: "🌍",
      title: "Commerce Général",
      description: "Importation, exportation et distribution de divers produits avec approvisionnement en biens de consommation",
      features: ["Import/Export", "Distribution", "Approvisionnement", "Biens de consommation"]
    },
    {
      icon: "📋",
      title: "Fournitures & Consommables",
      description: "Produits de bureau, équipements divers et consommables pour tous vos besoins professionnels",
      features: ["Produits de bureau", "Équipements", "Consommables", "Solutions pro"]
    },
    {
      icon: "🎉",
      title: "Événementiel",
      description: "Conception, organisation et gestion d'événements privés et corporatifs de A à Z",
      features: ["Événements privés", "Événements corporate", "Gestion complète", "Conception sur mesure"]
    },
    {
      icon: "💻",
      title: "Solutions Numériques",
      description: "Développement de solutions informatiques pour les PME et accompagnement dans la transition digitale",
      features: ["Développement web", "Solutions PME", "Transition digitale", "Accompagnement tech"]
    },
    {
      icon: "🚀",
      title: "Entrepreneuriat",
      description: "Facilitation administrative, accompagnement et conseils stratégiques pour les porteurs de projets",
      features: ["Création d'entreprise", "Conseils stratégiques", "Facilitation administrative", "Accompagnement"]
    },
    {
      icon: "💰",
      title: "Accès au Financement",
      description: "Conseil, encadrement et facilitation pour l'accès au crédit bancaire et aux financements",
      features: ["Crédit bancaire", "Facilitation financière", "Conseil financier", "Encadrement"]
    },
    {
      icon: "🏠",
      title: "Immobilier",
      description: "Facilitation de transactions immobilières (achat et vente) avec accompagnement dans les démarches",
      features: ["Achat/Vente", "Transactions", "Accompagnement juridique", "Démarches"]
    },
    {
      icon: "👥",
      title: "Ressources Humaines",
      description: "Recrutement et mise à disposition de profils qualifiés avec solutions adaptées aux entreprises",
      features: ["Recrutement", "Profils qualifiés", "Placement personnel", "Solutions RH"]
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Nos <span className="text-gradient">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            OMEGA MULTI SERVICES met à votre disposition une large gamme de services 
            pour répondre à tous vos besoins personnels et professionnels.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-omega-primary to-omega-gold mx-auto rounded-full"></div>
        </div>

        {/* Grille des services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-omega card-hover border border-gray-100 group"
            >
              <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-omega-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 bg-omega-gold rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Section CTA */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Besoin d'un service personnalisé ?
          </h3>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Notre équipe d'experts est à votre disposition pour étudier vos besoins spécifiques 
            et vous proposer des solutions sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const element = document.getElementById('contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-omega-primary hover:bg-blue-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Demander un devis
            </button>
            <button className="bg-white hover:bg-gray-50 text-omega-primary px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 border-2 border-omega-primary">
              Télécharger notre brochure
            </button>
          </div>
        </div>

        {/* Avantages */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Pourquoi choisir OMEGA ?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Solutions Intégrées</h4>
              <p className="text-gray-600">
                Une approche globale qui couvre tous vos besoins en un seul endroit
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">⚡</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Réactivité</h4>
              <p className="text-gray-600">
                Des délais respectés et une réactivité optimale pour tous vos projets
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-2xl">🏆</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Excellence</h4>
              <p className="text-gray-600">
                Un standard de qualité élevé dans tous nos domaines d'intervention
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
