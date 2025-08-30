'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaCalendarAlt, FaGlassCheers, FaUsers, FaMicrophone, FaCamera, FaLightbulb } from 'react-icons/fa'
import { MdEventAvailable, MdCelebration, MdBusinessCenter } from 'react-icons/md'

export default function EventsPage() {
  return (
    <ServicePageTemplate
      title="Événementiel"
      subtitle="Conception, organisation et gestion d'événements privés et corporatifs"
      description="OMEGA MULTI SERVICES vous accompagne dans la conception et l'organisation de vos événements, qu'ils soient privés ou professionnels. Notre équipe créative et expérimentée s'occupe de chaque détail pour faire de votre événement un moment mémorable."
      icon={<FaCalendarAlt className="text-white text-xl" />}
      features={[
        "Organisation d'événements privés (mariages, anniversaires, cérémonies)",
        "Événements corporatifs (séminaires, conférences, lancements de produits)",
        "Gestion complète de A à Z (concept, logistique, coordination)",
        "Location d'équipements événementiels",
        "Services de traiteur et restauration",
        "Couverture photo et vidéo professionnelle"
      ]}
      benefits={[
        {
          title: "Créativité et originalité",
          description: "Des concepts uniques adaptés à votre image et vos objectifs",
          icon: <FaLightbulb className="text-2xl" />
        },
        {
          title: "Gestion sans stress",
          description: "Une prise en charge complète pour vous permettre de profiter pleinement de l'événement",
          icon: <MdEventAvailable className="text-2xl" />
        },
        {
          title: "Réseau de partenaires",
          description: "Des prestataires de qualité pour tous les aspects de votre événement",
          icon: <FaUsers className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Briefing et concept",
          description: "Nous définissons ensemble vos attentes et élaborons un concept sur mesure"
        },
        {
          step: 2,
          title: "Planification détaillée",
          description: "Nous organisons tous les aspects logistiques et coordonnons les prestataires"
        },
        {
          step: 3,
          title: "Exécution et suivi",
          description: "Nous gérons l'événement de A à Z et assurons son bon déroulement"
        }
      ]}
      relatedServices={[
        { name: "Tourisme & Voyages", path: "/services/tourisme" },
        { name: "Mobilité & Transport", path: "/services/mobilite" },
        { name: "Fournitures & Consommables", path: "/services/fournitures" }
      ]}
      imagePlaceholder="Organisation d'événements et célébrations"
      gradient="gradient-bg"
    />
  )
}
