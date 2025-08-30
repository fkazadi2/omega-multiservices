'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaLaptop, FaCode, FaMobile, FaChartLine, FaServer, FaUserShield } from 'react-icons/fa'
import { MdDeveloperMode, MdOutlineDevices, MdSchool } from 'react-icons/md'

export default function DigitalSolutionsPage() {
  return (
    <ServicePageTemplate
      title="Solutions Numériques"
      subtitle="Développement de solutions informatiques et accompagnement dans la transition digitale"
      description="OMEGA MULTI SERVICES vous accompagne dans votre transformation numérique avec des solutions adaptées à votre entreprise. Notre équipe d'experts en technologies vous aide à optimiser vos processus et à développer votre présence digitale."
      icon={<FaLaptop className="text-white text-xl" />}
      features={[
        "Développement de sites web et applications sur mesure",
        "Création de solutions de gestion d'entreprise",
        "Accompagnement à la transition digitale des PME",
        "Mise en place d'outils collaboratifs et de productivité",
        "Formation et support technique",
        "Stratégie de présence en ligne et marketing digital"
      ]}
      benefits={[
        {
          title: "Solutions sur mesure",
          description: "Des développements adaptés à vos besoins spécifiques et à votre secteur d'activité",
          icon: <FaCode className="text-2xl" />
        },
        {
          title: "Expertise technique",
          description: "Une équipe de développeurs et consultants qualifiés pour vous accompagner",
          icon: <MdDeveloperMode className="text-2xl" />
        },
        {
          title: "Accompagnement complet",
          description: "Un suivi de A à Z, de la conception à la formation des utilisateurs",
          icon: <MdSchool className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Analyse des besoins",
          description: "Nous évaluons vos besoins numériques et définissons les objectifs"
        },
        {
          step: 2,
          title: "Conception et développement",
          description: "Nous concevons et développons des solutions adaptées à vos besoins"
        },
        {
          step: 3,
          title: "Déploiement et formation",
          description: "Nous mettons en place les solutions et formons vos équipes"
        }
      ]}
      relatedServices={[
        { name: "Entrepreneuriat", path: "/services/entrepreneuriat" },
        { name: "Fournitures & Consommables", path: "/services/fournitures" },
        { name: "Ressources Humaines", path: "/services/ressources-humaines" }
      ]}
      imagePlaceholder="Développement web et solutions digitales"
      gradient="gradient-bg-red"
    />
  )
}
