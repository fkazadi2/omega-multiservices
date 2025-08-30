'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaUsers, FaUserTie, FaFileAlt, FaHandshake, FaChalkboardTeacher, FaChartLine } from 'react-icons/fa'
import { MdPeople, MdSchool, MdAssignment } from 'react-icons/md'

export default function HumanResourcesPage() {
  return (
    <ServicePageTemplate
      title="Ressources Humaines"
      subtitle="Recrutement et mise à disposition de profils qualifiés pour les entreprises"
      description="OMEGA MULTI SERVICES vous accompagne dans la gestion de vos ressources humaines avec des solutions adaptées à vos besoins. Notre expertise en recrutement et en gestion du personnel vous permet d'optimiser votre capital humain."
      icon={<FaUsers className="text-white text-xl" />}
      features={[
        "Recrutement de profils qualifiés pour tous types de postes",
        "Mise à disposition de personnel temporaire ou permanent",
        "Évaluation et sélection de candidats",
        "Formation et développement des compétences",
        "Conseil en gestion des ressources humaines",
        "Accompagnement dans les procédures administratives liées au personnel"
      ]}
      benefits={[
        {
          title: "Sélection rigoureuse",
          description: "Un processus de recrutement exigeant pour vous garantir des profils de qualité",
          icon: <FaUserTie className="text-2xl" />
        },
        {
          title: "Gain de temps",
          description: "Une prise en charge complète du processus de recrutement pour vous permettre de vous concentrer sur votre cœur de métier",
          icon: <FaChartLine className="text-2xl" />
        },
        {
          title: "Expertise RH",
          description: "Des consultants expérimentés pour vous conseiller dans votre stratégie de ressources humaines",
          icon: <MdPeople className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Analyse des besoins",
          description: "Nous définissons précisément vos besoins en ressources humaines"
        },
        {
          step: 2,
          title: "Recherche et sélection",
          description: "Nous identifions et évaluons les candidats correspondant à vos critères"
        },
        {
          step: 3,
          title: "Intégration et suivi",
          description: "Nous assurons l'intégration et le suivi des collaborateurs"
        }
      ]}
      relatedServices={[
        { name: "Entrepreneuriat", path: "/services/entrepreneuriat" },
        { name: "Solutions Numériques", path: "/services/solutions-numeriques" },
        { name: "Formation professionnelle", path: "/services/solutions-numeriques" }
      ]}
      imagePlaceholder="Recrutement et gestion des ressources humaines"
      gradient="gradient-bg-turquoise"
    />
  )
}
