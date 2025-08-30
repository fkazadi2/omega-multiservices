'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaDollarSign, FaChartLine, FaFileInvoiceDollar, FaHandshake, FaUniversity, FaShieldAlt } from 'react-icons/fa'
import { MdAttachMoney, MdAccountBalance, MdAssignment } from 'react-icons/md'

export default function FinancingPage() {
  return (
    <ServicePageTemplate
      title="Accès au Financement"
      subtitle="Conseil, encadrement et facilitation pour l'accès au crédit bancaire"
      description="OMEGA MULTI SERVICES vous accompagne dans vos démarches d'accès au financement pour vos projets personnels et professionnels. Notre expertise vous permet d'optimiser vos chances d'obtenir les fonds nécessaires à la réalisation de vos ambitions."
      icon={<FaDollarSign className="text-white text-xl" />}
      features={[
        "Conseil et orientation vers les solutions de financement adaptées",
        "Montage de dossiers de financement bancaire",
        "Facilitation des relations avec les institutions financières",
        "Structuration financière de projets d'investissement",
        "Accompagnement dans les négociations bancaires",
        "Suivi et optimisation de votre plan de financement"
      ]}
      benefits={[
        {
          title: "Expertise financière",
          description: "Une connaissance approfondie des mécanismes de financement et des attentes des institutions",
          icon: <FaChartLine className="text-2xl" />
        },
        {
          title: "Réseau bancaire",
          description: "Des relations privilégiées avec les principales institutions financières",
          icon: <FaUniversity className="text-2xl" />
        },
        {
          title: "Optimisation des chances",
          description: "Une approche structurée pour maximiser vos chances d'obtenir un financement",
          icon: <FaHandshake className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Analyse du projet",
          description: "Nous évaluons votre projet et vos besoins de financement"
        },
        {
          step: 2,
          title: "Montage du dossier",
          description: "Nous préparons un dossier solide et convaincant pour les institutions financières"
        },
        {
          step: 3,
          title: "Négociation et suivi",
          description: "Nous vous accompagnons dans les négociations et le suivi de votre demande"
        }
      ]}
      relatedServices={[
        { name: "Entrepreneuriat", path: "/services/entrepreneuriat" },
        { name: "Immobilier", path: "/services/immobilier" },
        { name: "Commerce Général", path: "/services/commerce" }
      ]}
      imagePlaceholder="Accès au financement et relations bancaires"
      gradient="gradient-bg"
    />
  )
}
