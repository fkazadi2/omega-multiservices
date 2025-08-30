import Link from 'next/link'
import { FaArrowRight, FaBuilding, FaUsers, FaLightbulb } from 'react-icons/fa'
import { MdLocationOn, MdBusinessCenter, MdTrendingUp } from 'react-icons/md'

export default function AboutSummary() {
  const highlights = [
    {
      icon: <FaBuilding className="text-3xl text-omega-primary" />,
      title: "Entreprise Congolaise",
      description: "SARLU établie pour 99 ans"
    },
    {
      icon: <MdLocationOn className="text-3xl text-omega-secondary" />,
      title: "Présence Nationale",
      description: "Kinshasa et Kolwezi"
    },
    {
      icon: <MdBusinessCenter className="text-3xl text-omega-accent" />,
      title: "Solutions Multiples",
      description: "10+ domaines d'activité"
    }
  ]

  const values = [
    {
      icon: <FaLightbulb className="text-2xl" />,
      title: "Innovation",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "Fiabilité", 
      gradient: "gradient-bg"
    },
    {
      icon: <MdTrendingUp className="text-2xl" />,
      title: "Excellence",
      gradient: "gradient-bg-red"
    }
  ]

  return (
    <section id="about-summary" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            À propos d'<span className="text-gradient">OMEGA</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une entreprise congolaise dynamique et polyvalente, moderne, multisectorielle 
            et résolument tournée vers l'avenir.
          </p>
        </div>

        {/* Highlights en grille */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {highlights.map((item, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-omega card-hover text-center">
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Section Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Notre Mission</h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              Apporter des <strong>solutions globales et intégrées</strong> aux défis quotidiens 
              des particuliers et des entreprises. Nous croyons que l'efficacité naît de la 
              diversification et de l'innovation.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Installée à Kinshasa sur l'avenue Buburu et à Kolwezi, OMEGA MULTI SERVICES 
              incarne une nouvelle génération d'entreprises congolaises.
            </p>
            <Link 
              href="/a-propos"
              className="inline-flex items-center bg-omega-primary hover:bg-omega-dark text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 group"
            >
              En savoir plus
              <FaArrowRight className="ml-2 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Notre Vision</h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Bâtir une <strong>entreprise référence en RDC et à l'international</strong>, 
              reconnue pour son sérieux, son innovation et sa fiabilité. Être le partenaire 
              de confiance qui facilite la vie.
            </p>
            
            {/* Valeurs */}
            <div className="grid grid-cols-3 gap-4">
              {values.map((value, index) => (
                <div key={index} className={`${value.gradient} rounded-xl p-4 text-white text-center`}>
                  <div className="flex justify-center mb-2">
                    {value.icon}
                  </div>
                  <div className="text-sm font-semibold">{value.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-omega text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            ✨ En choisissant OMEGA MULTI SERVICES
          </h3>
          <p className="text-gray-600 text-lg max-w-4xl mx-auto leading-relaxed mb-8">
            Vous faites le choix d'un <strong>partenaire global</strong>, capable d'accompagner 
            vos projets personnels, professionnels et institutionnels, avec une approche 
            innovante, fiable et résolument tournée vers l'avenir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/services"
              className="bg-omega-secondary hover:bg-omega-turquoise-end text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Découvrir nos services
            </Link>
            <Link 
              href="/contact"
              className="bg-omega-accent hover:bg-omega-red-end text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
