import { MdBusiness, MdGroups, MdLocationOn, MdTrendingUp, MdStar, MdVerified, MdDiversity3 } from 'react-icons/md'
import { FaBuilding, FaUsers, FaChartLine, FaCheckCircle, FaLightbulb, FaHandshake } from 'react-icons/fa'

export default function StatsSection() {
  const stats = [
    {
      number: "99+",
      label: "Années d'expérience",
      description: "Un engagement à long terme"
    },
    {
      number: "10+",
      label: "Services spécialisés",
      description: "Solutions complètes"
    },
    {
      number: "2",
      label: "Bureaux (Kinshasa & Kolwezi)",
      description: "Présence nationale"
    },
    {
      number: "100%",
      label: "Satisfaction client",
      description: "Excellence garantie"
    }
  ]

  return (
    <section id="stats-section" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Grille des statistiques */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 group-hover:bg-omega-primary/5 group-hover:shadow-lg">
                <div className="text-4xl lg:text-5xl font-bold text-omega-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section expertise */}
        <div className="mt-20 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                Expertise & <span className="text-omega-primary">Proximité</span>
              </h2>
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-600">
                Un accompagnement sur-mesure
              </h3>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              Notre équipe pluridisciplinaire vous propose un accompagnement personnalisé, 
              de la création à la croissance de votre entreprise, avec rigueur et disponibilité. 
              Nous plaçons l'humain au cœur de nos engagements.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center">
                  <FaCheckCircle className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-gray-900">Professionnalisme</h4>
                <p className="text-sm text-gray-600">Rigueur et qualité dans chaque service</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 gradient-bg-turquoise rounded-xl flex items-center justify-center">
                  <MdDiversity3 className="text-white text-xl" />
                </div>
                <h4 className="font-semibold text-gray-900">Polyvalence</h4>
                <p className="text-sm text-gray-600">Expertise multisectorielle</p>
              </div>
            </div>
          </div>

          {/* Image de l'équipe */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl shadow-xl overflow-hidden">
              <img 
                src="/images/team.jpg" 
                alt="Équipe OMEGA en réunion" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-lg font-semibold">
                  Équipe OMEGA
                </h3>
                <p className="text-sm text-white/80">
                  Excellence & Professionnalisme
                </p>
              </div>
            </div>

            {/* Badge confiance */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 gradient-bg-red rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Confiance</div>
                  <div className="text-xs text-gray-500">& Sécurité</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
