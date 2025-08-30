import Logo from './Logo'

export default function About() {
  const values = [
    {
      icon: "🎯",
      title: "Professionnalisme",
      description: "Rigueur et qualité dans chaque service rendu"
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Des solutions modernes pour répondre aux défis d'aujourd'hui et de demain"
    },
    {
      icon: "🤝",
      title: "Fiabilité",
      description: "Transparence et confiance dans toutes nos relations"
    },
    {
      icon: "🌟",
      title: "Polyvalence",
      description: "Une expertise multisectorielle qui fait notre force"
    },
    {
      icon: "🌱",
      title: "Engagement",
      description: "Contribution au développement durable de la RDC"
    }
  ]

  return (
    <section id="apropos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            À propos de <span className="text-gradient">OMEGA</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une entreprise congolaise dynamique et polyvalente, bâtie pour durer 99 ans, 
            avec une vision long terme et l'ambition de devenir un acteur incontournable.
          </p>
        </div>

        {/* Qui sommes-nous */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Qui sommes-nous ?</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              <strong>OMEGA MULTI SERVICES SARLU</strong> est une entreprise congolaise dynamique et polyvalente, 
              installée à Kinshasa, sur l'avenue Buburu, dans la commune de Kalamu. Constituée sous la forme 
              d'une société à responsabilité limitée unipersonnelle (SARLU), elle est bâtie pour durer : 
              son horizon est de 99 ans.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Née d'une volonté de répondre aux besoins multiples des particuliers, des entreprises et des institutions, 
              OMEGA MULTI SERVICES incarne une nouvelle génération d'entreprises : moderne, multisectorielle et 
              résolument tournée vers l'avenir.
            </p>
            <div className="flex items-center space-x-4">
              <Logo 
                variant="default"
                width={50}
                height={50}
                showText={false}
              />
              <div>
                <div className="font-semibold text-gray-900">Kinshasa, RDC</div>
                <div className="text-gray-600">Avenue Buburu, Commune de Kalamu</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-omega">
            <div className="text-center">
              <div className="text-6xl font-bold text-gradient mb-4">99</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Années d'engagement</div>
              <div className="text-gray-600">
                Un horizon à long terme qui reflète notre vision et notre ambition
              </div>
            </div>
          </div>
        </div>

        {/* Mission et Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white rounded-2xl p-8 shadow-omega card-hover">
            <div className="text-4xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              Apporter des solutions globales et intégrées aux défis quotidiens des particuliers 
              et des entreprises. Nous croyons que l'efficacité naît de la diversification et de l'innovation.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-omega card-hover">
            <div className="text-4xl mb-6">🚀</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              Bâtir une entreprise référence en RDC et à l'international, reconnue pour son sérieux, 
              son innovation et sa fiabilité. Être le partenaire de confiance qui facilite la vie.
            </p>
          </div>
        </div>

        {/* Nos Valeurs */}
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">Nos Valeurs</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Chez OMEGA MULTI SERVICES, nous plaçons l'humain et la confiance au cœur de nos engagements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {values.slice(0, 3).map((value, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-omega card-hover text-center">
              <div className="text-3xl mb-4">{value.icon}</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {values.slice(3).map((value, index) => (
            <div key={index + 3} className="bg-white rounded-xl p-6 shadow-omega card-hover text-center">
              <div className="text-3xl mb-4">{value.icon}</div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        {/* Perspectives */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-omega mt-16">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Perspectives d'Avenir</h3>
            <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto">
              Dans les années à venir, OMEGA MULTI SERVICES entend renforcer sa présence à travers l'ouverture 
              de nouvelles agences et succursales en RDC et à l'étranger. Notre ambition est d'élargir notre réseau 
              afin de nous rapprocher encore davantage de nos clients et partenaires, et de consolider notre rôle 
              de catalyseur de solutions pratiques et durables.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
