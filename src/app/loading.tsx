export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-omega-primary via-omega-secondary to-omega-teal">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto animate-pulse">
            <span className="text-white font-bold text-3xl">Ω</span>
          </div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-white/30 rounded-2xl animate-spin mx-auto"></div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">OMEGA MULTI SERVICES</h2>
        <p className="text-white/80">Chargement en cours...</p>
        <div className="mt-6 flex justify-center space-x-1">
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-white/60 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  )
}
