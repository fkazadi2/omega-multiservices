'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaCar, FaTruck, FaTools, FaShieldAlt, FaUserTie, FaHandshake } from 'react-icons/fa'
import { MdDirectionsCar, MdLocalShipping, MdSecurity } from 'react-icons/md'

export default function MobilityPage() {
  return (
    <ServicePageTemplate
      title="Mobilité & Transport"
      subtitle="Solutions complètes de mobilité pour particuliers et entreprises"
      description="OMEGA MULTI SERVICES propose des solutions de mobilité adaptées à tous vos besoins. Que vous soyez un particulier ou une entreprise, nous vous offrons des services de location et de vente de véhicules de qualité, accompagnés d'un service client irréprochable."
      icon={<FaCar className="text-white text-xl" />}
      features={[
        "Location de véhicules courte et longue durée pour particuliers et entreprises",
        "Vente de véhicules neufs et d'occasion adaptés à tous les besoins",
        "Flotte diversifiée : berlines, SUV, utilitaires, véhicules de luxe",
        "Solutions de transport pour entreprises et événements",
        "Service de maintenance et d'entretien",
        "Assistance routière 24/7"
      ]}
      benefits={[
        {
          title: "Flexibilité maximale",
          description: "Des formules adaptées à vos besoins spécifiques et à votre budget",
          icon: <FaHandshake className="text-2xl" />
        },
        {
          title: "Qualité garantie",
          description: "Une flotte de véhicules récents et parfaitement entretenus",
          icon: <FaShieldAlt className="text-2xl" />
        },
        {
          title: "Service professionnel",
          description: "Une équipe expérimentée pour vous conseiller et vous accompagner",
          icon: <FaUserTie className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Évaluation des besoins",
          description: "Nous analysons vos besoins en mobilité pour proposer la solution idéale"
        },
        {
          step: 2,
          title: "Proposition personnalisée",
          description: "Nous élaborons une offre sur mesure adaptée à votre situation"
        },
        {
          step: 3,
          title: "Mise en service",
          description: "Livraison du véhicule et suivi régulier pour garantir votre satisfaction"
        }
      ]}
      relatedServices={[
        { name: "Tourisme & Voyages", path: "/services/tourisme" },
        { name: "Commerce Général", path: "/services/commerce" },
        { name: "Événementiel", path: "/services/evenementiel" }
      ]}
      imagePlaceholder="Flotte de véhicules et solutions de mobilité"
      gradient="gradient-bg"
    />
  )
}
