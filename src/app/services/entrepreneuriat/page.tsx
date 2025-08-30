'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaRocket, FaChartLine, FaFileContract, FaHandshake, FaLightbulb, FaUserTie } from 'react-icons/fa'
import { MdBusiness, MdAssignment, MdSchool } from 'react-icons/md'

export default function EntrepreneurshipPage() {
  return (
    <ServicePageTemplate
      title="Entrepreneuriat"
      subtitle="Facilitation administrative et accompagnement des porteurs de projets"
      description="OMEGA MULTI SERVICES accompagne les entrepreneurs et porteurs de projets dans la création et le développement de leur entreprise. Nous vous offrons un soutien complet, de l'idée initiale à la croissance de votre activité."
      icon={<FaRocket className="text-white text-xl" />}
      features={[
        "Accompagnement à la création d'entreprise",
        "Facilitation administrative et juridique",
        "Élaboration de business plans et études de marché",
        "Conseils stratégiques pour le développement",
        "Formation en gestion d'entreprise",
        "Mise en relation avec des partenaires et investisseurs"
      ]}
      benefits={[
        {
          title: "Expertise locale",
          description: "Une connaissance approfondie du contexte entrepreneurial congolais",
          icon: <MdBusiness className="text-2xl" />
        },
        {
          title: "Accompagnement personnalisé",
          description: "Un suivi adapté à votre projet et à vos ambitions",
          icon: <FaHandshake className="text-2xl" />
        },
        {
          title: "Vision stratégique",
          description: "Des conseils pour optimiser le développement de votre entreprise",
          icon: <FaLightbulb className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Analyse du projet",
          description: "Nous évaluons votre idée et définissons les étapes clés"
        },
        {
          step: 2,
          title: "Structuration",
          description: "Nous vous aidons à structurer votre projet et à accomplir les démarches administratives"
        },
        {
          step: 3,
          title: "Lancement et suivi",
          description: "Nous vous accompagnons dans le lancement et le développement de votre activité"
        }
      ]}
      relatedServices={[
        { name: "Accès au Financement", path: "/services/financement" },
        { name: "Solutions Numériques", path: "/services/solutions-numeriques" },
        { name: "Ressources Humaines", path: "/services/ressources-humaines" }
      ]}
      imagePlaceholder="Accompagnement entrepreneurial et création d'entreprise"
      gradient="gradient-bg-turquoise"
    />
  )
}
