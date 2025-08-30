'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { FaBuilding, FaUsers, FaLightbulb, FaHandshake, FaSeedling } from 'react-icons/fa'
import { MdLocationOn, MdTrendingUp, MdGroups, MdBusiness } from 'react-icons/md'

export default function AboutPage() {
  const values = [
    {
      icon: <FaUsers className="text-4xl mb-4" />,
      title: "Professionnalisme",
      description: "Rigueur et qualité dans chaque service rendu",
      gradient: "gradient-bg"
    },
    {
      icon: <FaLightbulb className="text-4xl mb-4" />,
      title: "Innovation",
      description: "Des solutions modernes pour répondre aux défis d'aujourd'hui et de demain",
      gradient: "gradient-bg-turquoise"
    },
    {
      icon: <FaHandshake className="text-4xl mb-4" />,
      title: "Fiabilité",
      description: "Transparence et confiance dans toutes nos relations",
      gradient: "gradient-bg-red"
    },
    {
      icon: <MdGroups className="text-4xl mb-4" />,
      title: "Polyvalence",
      description: "Une expertise multisectorielle qui fait notre force",
      gradient: "gradient-bg"
    },
    {
      icon: <FaSeedling className="text-4xl mb-4" />,
      title: "Engagement",
      description: "Contribution au développement durable de la RDC",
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
              À propos d'<span className="text-omega-turquoise-start">OMEGA</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Une entreprise congolaise dynamique et polyvalente, constituée pour durer 99 ans, 
              avec une vision long terme et l'ambition de devenir un acteur incontournable.
            </p>
          </div>
        </div>
      </section>

      {/* Qui sommes-nous */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Qui sommes-nous ?</h2>
              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-gray-600">
                  <strong className="text-omega-primary">OMEGA MULTI SERVICES SARLU</strong> est une entreprise 
                  congolaise dynamique et polyvalente, installée à Kinshasa, sur l'avenue Buburu, 
                  dans la commune de Kalamu.
                </p>
                <p className="text-gray-600">
                  Constituée sous la forme d'une <strong>société à responsabilité limitée unipersonnelle (SARLU)</strong>, 
                  elle est bâtie pour durer : son horizon est de <strong className="text-omega-accent">99 ans</strong>, 
                  reflet de sa vision long terme et de son ambition de devenir un acteur incontournable dans 
                  l'écosystème économique et social de la République Démocratique du Congo.
                </p>
                <p className="text-gray-600">
                  Née d'une volonté de répondre aux besoins multiples des particuliers, des entreprises 
                  et des institutions, OMEGA MULTI SERVICES incarne une <strong>nouvelle génération d'entreprises</strong> : 
                  moderne, multisectorielle et résolument tournée vers l'avenir.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-omega-primary text-white p-8 rounded-2xl text-center">
                <MdLocationOn className="text-4xl mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Kinshasa</h3>
                <p className="text-sm opacity-90">Avenue Buburu, Commune de Kalamu</p>
              </div>
              <div className="bg-omega-secondary text-white p-8 rounded-2xl text-center">
                <MdBusiness className="text-4xl mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Kolwezi</h3>
                <p className="text-sm opacity-90">Av. Alain Ngwej, Q/RVA</p>
              </div>
              <div className="bg-omega-accent text-white p-8 rounded-2xl text-center col-span-2">
                <div className="text-5xl font-bold mb-2">99</div>
                <p className="text-lg">Années d'engagement pour l'avenir</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission et Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div className="bg-white rounded-3xl p-10 shadow-omega">
              <div className="text-center mb-8">
                <div className="w-20 h-20 gradient-bg-turquoise rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MdTrendingUp className="text-3xl text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Notre Mission</h2>
              </div>
              <div className="space-y-4 text-lg">
                <p className="text-gray-600 leading-relaxed">
                  Notre mission est simple mais ambitieuse : <strong>apporter des solutions globales 
                  et intégrées aux défis quotidiens</strong> des particuliers et des entreprises.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous croyons que l'efficacité naît de la <strong className="text-omega-primary">diversification 
                  et de l'innovation</strong>. C'est pourquoi nous avons conçu un portefeuille de services 
                  capable de couvrir plusieurs dimensions de la vie sociale, professionnelle et économique.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-omega">
              <div className="text-center mb-8">
                <div className="w-20 h-20 gradient-bg-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <FaBuilding className="text-3xl text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Notre Vision</h2>
              </div>
              <div className="space-y-4 text-lg">
                <p className="text-gray-600 leading-relaxed">
                  Notre vision est de bâtir une <strong>entreprise référence en RDC et à l'international</strong>, 
                  reconnue pour son sérieux, son innovation et sa fiabilité.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Nous voulons être le <strong className="text-omega-secondary">partenaire de confiance</strong> qui 
                  facilite la vie, accompagne les entreprises dans leur croissance et contribue activement 
                  au développement économique et social du pays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Nos Valeurs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chez OMEGA MULTI SERVICES, nous plaçons l'humain et la confiance au cœur de nos engagements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-omega card-hover text-center group">
                <div className={`w-20 h-20 ${value.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 text-white transform group-hover:scale-110 transition-transform duration-300`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4 group-hover:text-omega-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perspectives */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Perspectives d'Avenir</h2>
            <div className="bg-white rounded-3xl p-10 shadow-omega">
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Dans les années à venir, <strong className="text-omega-primary">OMEGA MULTI SERVICES</strong> entend 
                renforcer sa présence à travers l'ouverture de nouvelles agences et succursales en RDC et à l'étranger.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Notre ambition est d'élargir notre réseau afin de nous rapprocher encore davantage de nos clients 
                et partenaires, et de consolider notre rôle de <strong className="text-omega-secondary">catalyseur 
                de solutions pratiques et durables</strong>.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-bold text-omega-accent mb-2">2024+</div>
                  <div className="text-gray-600">Expansion nationale</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-omega-primary mb-2">5+</div>
                  <div className="text-gray-600">Nouvelles agences</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-omega-secondary mb-2">∞</div>
                  <div className="text-gray-600">Opportunités créées</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
