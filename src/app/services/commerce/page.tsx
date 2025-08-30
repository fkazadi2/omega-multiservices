'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaGlobe, FaShippingFast, FaWarehouse, FaChartLine, FaHandshake, FaFileContract } from 'react-icons/fa'
import { MdInventory, MdOutlineImportExport, MdLocalShipping } from 'react-icons/md'

export default function CommercePage() {
  return (
    <ServicePageTemplate
      title="Commerce Général"
      subtitle="Importation, exportation et distribution de produits variés"
      description="OMEGA MULTI SERVICES vous accompagne dans toutes vos opérations commerciales nationales et internationales. Notre expertise en import-export et en distribution vous permet d'accéder à des produits de qualité et d'étendre votre portée commerciale."
      icon={<FaGlobe className="text-white text-xl" />}
      features={[
        "Importation de produits divers adaptés au marché congolais",
        "Exportation de produits locaux vers les marchés internationaux",
        "Distribution et chaîne d'approvisionnement optimisée",
        "Gestion des formalités douanières et administratives",
        "Sourcing de produits de qualité auprès de fournisseurs fiables",
        "Solutions logistiques intégrées"
      ]}
      benefits={[
        {
          title: "Réseau international",
          description: "Un réseau de partenaires dans plusieurs pays pour faciliter vos échanges commerciaux",
          icon: <MdOutlineImportExport className="text-2xl" />
        },
        {
          title: "Expertise locale",
          description: "Une connaissance approfondie du marché congolais et de ses spécificités",
          icon: <FaChartLine className="text-2xl" />
        },
        {
          title: "Solutions complètes",
          description: "Un accompagnement de A à Z dans toutes vos opérations commerciales",
          icon: <FaHandshake className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Analyse des besoins",
          description: "Nous évaluons vos besoins commerciaux et objectifs"
        },
        {
          step: 2,
          title: "Stratégie commerciale",
          description: "Nous élaborons une stratégie d'import-export ou de distribution adaptée"
        },
        {
          step: 3,
          title: "Exécution et suivi",
          description: "Nous gérons les opérations et assurons un suivi rigoureux"
        }
      ]}
      relatedServices={[
        { name: "Fournitures & Consommables", path: "/services/fournitures" },
        { name: "Mobilité & Transport", path: "/services/mobilite" },
        { name: "Entrepreneuriat", path: "/services/entrepreneuriat" }
      ]}
      imagePlaceholder="Opérations d'import-export et chaîne logistique"
      gradient="gradient-bg-red"
    />
  )
}
