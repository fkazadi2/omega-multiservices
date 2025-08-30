'use client'

import ServicePageTemplate from '@/components/ServicePageTemplate'
import { FaPlane, FaPassport, FaHotel, FaMapMarkedAlt, FaGlobe, FaHeadset, FaUsers } from 'react-icons/fa'
import { MdFlight, MdOutlineBusinessCenter, MdSecurity } from 'react-icons/md'

export default function TourismePage() {
  return (
    <ServicePageTemplate
      title="Tourisme & Voyages"
      subtitle="Organisation de séjours et voyages d'affaires avec accompagnement personnalisé"
      description="OMEGA MULTI SERVICES vous accompagne dans tous vos projets de voyages, qu'ils soient professionnels ou personnels. Notre équipe d'experts vous propose des solutions sur mesure pour garantir des déplacements sans stress et parfaitement organisés."
      icon={<FaPlane className="text-white text-xl" />}
      features={[
        "Organisation complète de voyages d'affaires nationaux et internationaux",
        "Planification de séjours touristiques personnalisés",
        "Assistance aux démarches administratives (visas, passeports)",
        "Réservations hôtelières et transport",
        "Accompagnement personnalisé tout au long du séjour",
        "Services VIP et conciergerie"
      ]}
      benefits={[
        {
          title: "Expertise locale et internationale",
          description: "Notre connaissance approfondie des destinations et des procédures vous garantit un voyage sans accroc",
          icon: <FaGlobe className="text-2xl" />
        },
        {
          title: "Service personnalisé",
          description: "Chaque voyage est unique, nous adaptons nos services à vos besoins spécifiques",
          icon: <FaUsers className="text-2xl" />
        },
        {
          title: "Assistance 24/7",
          description: "Notre équipe reste disponible pendant toute la durée de votre séjour pour vous assister",
          icon: <FaHeadset className="text-2xl" />
        }
      ]}
      process={[
        {
          step: 1,
          title: "Consultation",
          description: "Nous analysons vos besoins et objectifs pour votre voyage"
        },
        {
          step: 2,
          title: "Planification",
          description: "Nous élaborons un itinéraire détaillé et personnalisé"
        },
        {
          step: 3,
          title: "Réalisation",
          description: "Nous gérons toutes les réservations et vous accompagnons pendant votre séjour"
        }
      ]}
      relatedServices={[
        { name: "Mobilité & Transport", path: "/services/mobilite" },
        { name: "Événementiel", path: "/services/evenementiel" },
        { name: "Services aux entreprises", path: "/services/ressources-humaines" }
      ]}
      imagePlaceholder="Illustration de voyages d'affaires et touristiques"
      gradient="gradient-bg-turquoise"
    />
  )
}
