export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background avec gradient */}
      <div className="absolute inset-0 gradient-bg"></div>
      
      {/* Overlay avec motifs géométriques */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/30 rounded-full"></div>
        <div className="absolute top-40 right-32 w-24 h-24 border border-white/20 rounded-lg rotate-45"></div>
        <div className="absolute bottom-32 left-1/3 w-16 h-16 border border-white/25 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 border border-white/15 rounded-lg rotate-12"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <span className="text-orange-300 mr-2">✨</span>
            <span className="text-sm font-medium">Entreprise congolaise de référence depuis 99 ans</span>
          </div>

          {/* Titre principal */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            OMEGA
            <span className="block text-omega-gold">MULTI SERVICES</span>
          </h1>

          {/* Sous-titre */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 font-light">
            Solutions globales et intégrées pour les particuliers, <br className="hidden md:block" />
            entreprises et institutions en République Démocratique du Congo
          </p>

          {/* Description */}
          <p className="text-lg mb-12 text-white/80 max-w-2xl mx-auto">
            Une entreprise moderne, multisectorielle et résolument tournée vers l'avenir, 
            installée à Kinshasa et bientôt dans toute la RDC.
          </p>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('services')}
              className="bg-omega-accent hover:bg-omega-gold text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              Découvrir nos services
            </button>
            <button 
              onClick={() => scrollToSection('apropos')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 border border-white/30"
            >
              En savoir plus
            </button>
          </div>

          {/* Statistiques */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-omega-gold mb-2">10+</div>
              <div className="text-sm text-white/90">Services offerts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-omega-gold mb-2">2</div>
              <div className="text-sm text-white/90">Villes présentes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-omega-gold mb-2">99</div>
              <div className="text-sm text-white/90">Années d'engagement</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-omega-gold mb-2">100%</div>
              <div className="text-sm text-white/90">Satisfaction client</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('apropos')}
          className="text-white/70 hover:text-white transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  )
}
