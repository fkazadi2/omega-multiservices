'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-8">
        <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">⚠️</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Oops ! Une erreur s'est produite</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Nous rencontrons actuellement un problème technique. 
          Notre équipe travaille à le résoudre rapidement.
        </p>
        <div className="space-y-4">
          <button
            onClick={reset}
            className="bg-omega-primary hover:bg-omega-secondary text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            Réessayer
          </button>
          <div>
            <a
              href="/"
              className="text-omega-primary hover:text-omega-secondary transition-colors"
            >
              Retour à l'accueil
            </a>
          </div>
        </div>
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-500">
            Si le problème persiste, contactez-nous :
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
