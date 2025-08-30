'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaHome, FaBuilding, FaFileContract, FaHandshake, FaSearchLocation, FaChartBar } from 'react-icons/fa'
import { MdApartment, MdRealEstateAgent, MdSecurity } from 'react-icons/md'

export default function RealEstatePage() {
  return (
    <ServicePageTemplate
      title="Immobilier"
      subtitle="Facilitation de transactions immobilières et accompagnement dans les démarches"
      description="OMEGA MULTI SERVICES vous accompagne dans tous vos projets immobiliers, de la recherche à la finalisation de votre transaction. Notre expertise du marché immobilier congolais vous permet de réaliser vos projets en toute sécurité."
      icon={<FaHome className="text-white text-xl" />}
      features={[
        "Facilitation des transactions d'achat et de vente de biens immobiliers",
        "Recherche personnalisée de biens selon vos critères",
        "Accompagnement dans les démarches administratives et juridiques",
        "Évaluation et estimation de biens immobiliers",
        "Conseil en investissement immobilier",
        "Gestion des relations avec les différents intervenants (notaires, administrations)"
      ]}
      benefits={[
        {
          title: "Connaissance du marché",
          description: "Une expertise approfondie du marché immobilier local et de ses spécificités",
          icon: <FaSearchLocation className="text-2xl" />
        },
        {
          title: "Sécurisation juridique",
          description: "Un accompagnement pour sécuriser tous les aspects légaux de votre transaction",
          icon: <FaFileContract className="text-2xl" />
        },
        {
          title: "Réseau de partenaires",
          description: "Des relations privilégiées avec les acteurs clés du secteur immobilier",
          icon: <FaHandshake className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Définition du projet",
          description: "Nous analysons vos besoins et objectifs immobiliers"
        },
        {
          step: 2,
          title: "Recherche et sélection",
          description: "Nous identifions les biens correspondant à vos critères"
        },
        {
          step: 3,
          title: "Transaction sécurisée",
          description: "Nous vous accompagnons dans toutes les étapes de la transaction"
        }
      ]}
      relatedServices={[
        { name: "Accès au Financement", path: "/services/financement" },
        { name: "Entrepreneuriat", path: "/services/entrepreneuriat" },
        { name: "Services juridiques", path: "/services/ressources-humaines" }
      ]}
      imagePlaceholder="Transactions immobilières et conseil en investissement"
      gradient="gradient-bg-red"
    />
  )
}
