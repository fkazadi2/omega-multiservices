import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-8">
        <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">404</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Page non trouvée</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          La page que vous recherchez n'existe pas ou a été déplacée. 
          Vérifiez l'URL ou retournez à l'accueil.
        </p>
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block bg-omega-primary hover:bg-omega-secondary text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Retour à l'accueil
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-md mx-auto">
            <Link href="#apropos" className="text-omega-primary hover:text-omega-secondary transition-colors">
              À propos
            </Link>
            <Link href="#services" className="text-omega-primary hover:text-omega-secondary transition-colors">
              Nos services
            </Link>
            <Link href="#contact" className="text-omega-primary hover:text-omega-secondary transition-colors">
              Contact
            </Link>
          </div>
        </div>
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">OMEGA MULTI SERVICES</h3>
          <p className="text-sm text-gray-500">
            Votre partenaire de confiance pour des solutions globales et intégrées
            <br />
            <a href="tel:+243892726774" className="text-omega-primary hover:underline">
              +243 892 726 774
            </a>
            {' | '}
            <a href="mailto:contact.o@omega-multiservices.com" className="text-omega-primary hover:underline">
              contact.o@omega-multiservices.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
