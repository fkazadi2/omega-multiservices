'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaClipboardList, FaBoxOpen, FaPrint, FaDesktop, FaShippingFast, FaChartLine } from 'react-icons/fa'
import { MdInventory, MdOutlineShoppingCart, MdLocalShipping } from 'react-icons/md'

export default function SuppliesPage() {
  return (
    <ServicePageTemplate
      title="Fournitures & Consommables"
      subtitle="Produits de bureau, équipements divers et consommables professionnels"
      description="OMEGA MULTI SERVICES vous propose une gamme complète de fournitures et consommables pour répondre à tous les besoins de votre entreprise. De la papeterie aux équipements informatiques, nous vous garantissons des produits de qualité et un service de livraison fiable."
      icon={<MdInventory className="text-white text-xl" />}
      features={[
        "Fournitures de bureau et papeterie professionnelle",
        "Équipements informatiques et périphériques",
        "Consommables pour imprimantes et photocopieurs",
        "Mobilier de bureau et aménagement d'espaces de travail",
        "Produits d'hygiène et d'entretien",
        "Service de livraison rapide et régulière"
      ]}
      benefits={[
        {
          title: "Qualité garantie",
          description: "Des produits sélectionnés auprès des meilleurs fournisseurs",
          icon: <FaBoxOpen className="text-2xl" />
        },
        {
          title: "Livraison rapide",
          description: "Un service de livraison efficace pour minimiser les ruptures de stock",
          icon: <FaShippingFast className="text-2xl" />
        },
        {
          title: "Prix compétitifs",
          description: "Des tarifs optimisés grâce à notre réseau de fournisseurs",
          icon: <FaChartLine className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Évaluation des besoins",
          description: "Nous analysons vos besoins en fournitures et consommables"
        },
        {
          step: 2,
          title: "Proposition personnalisée",
          description: "Nous élaborons une offre adaptée à votre consommation"
        },
        {
          step: 3,
          title: "Livraison régulière",
          description: "Nous assurons un approvisionnement continu selon vos besoins"
        }
      ]}
      relatedServices={[
        { name: "Commerce Général", path: "/services/commerce" },
        { name: "Solutions Numériques", path: "/services/solutions-numeriques" },
        { name: "Services aux entreprises", path: "/services/ressources-humaines" }
      ]}
      imagePlaceholder="Fournitures de bureau et équipements professionnels"
      gradient="gradient-bg-turquoise"
    />
  )
}
