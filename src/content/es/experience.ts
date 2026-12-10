import type { AffiliationEntry, ExperienceEntry } from "../en/experience";

export const experience: ExperienceEntry[] = [
  {
    period: "2024.07 - 2025.06",
    role: "Investigador Visitante",
    org: "Universidad de Missouri (MU), EE. UU.",
  },
  {
    period: "2020.09 - 2022.12",
    role: "Director, Sede de Educación y Formación",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
  },
  {
    period: "2014.08 - 2015.12",
    role: "Director, Oficina de Planificación y Coordinación",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
  },
  {
    period: "2013.02 - 2014.07",
    role:
      "Jefe, División de Educación de Nuevo Crecimiento y Centro de Desarrollo de Personal de Plataformas Marinas",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
  },
  {
    period: "2010.01 - 2013.01",
    role: "Jefe de Equipo, Formación de Personal (actual Equipo Ocean Polytech)",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
  },
  {
    period: "2006.01 - 2009.01",
    role: "Jefe de Equipo, Planificación Estratégica / Innovación y Planificación",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
    detail:
      "Planificó y dirigió el proyecto de traslado y reconstrucción de la sede central del KIMFT, de Nam-gu a Yeongdo-gu, en Busan.",
    images: ["/images/evidence/kimft-opening-2011.jpg"],
  },
  {
    period: "2001.06 - actualidad",
    role: "Profesor",
    org: "Instituto Coreano de Tecnología Marítima y Pesquera",
    detail:
      "Profesor responsable de la formación en seguridad de buques de pasajeros desde 2001 y de la certificación internacional en VTS desde 2005.",
  },
  {
    period: "1994.03 - 2001.05",
    role: "Oficial de Cubierta / Representante del Armador",
    org: "Hanjin Shipping",
    detail: "Recibió el primer buque metanero (LNG) de Corea del Sur.",
  },
];

export const education = [
  {
    period: "2004 - 2018",
    degree: "Doctorado en Ingeniería, Seguridad y Medio Ambiente Marítimo",
    school: "Universidad Marítima y Oceánica de Corea",
  },
  {
    period: "2002 - 2004",
    degree: "Máster en Ingeniería, Seguridad y Medio Ambiente Marítimo",
    school: "Universidad Marítima y Oceánica de Corea",
  },
  {
    period: "1990 - 1994",
    degree: "Ingeniería, Ciencias del Transporte Marítimo",
    school: "Universidad Marítima y Oceánica de Corea",
  },
];

export const currentAffiliations: AffiliationEntry[] = [
  {
    role: "Presidente",
    org: "Asociación Coreana para la Promoción de la Seguridad Marítima",
    period: "2023.12 - actualidad",
  },
  {
    role: "Vicepresidente",
    org: "Instituto Coreano de Investigación en Navegación y Puertos",
    period: "2026.01 - actualidad",
  },
  {
    role: "Asesor / Miembro del Comité, Comité de Expertos de la OMI",
    org: "Ministerio de Océanos y Pesca (División de Política de Seguridad Marítima)",
    period: "2023.12 - actualidad",
  },
  {
    role: "Miembro del Comité de Innovación Regulatoria",
    org: "Ministerio de Océanos y Pesca (División de Transporte Marítimo, Asuntos Marítimos y Puertos)",
    period: "2021.03 - actualidad",
  },
  {
    role: "Presidente del Comité de Política Educativa y Miembro del Consejo Editorial",
    org: "Sociedad Coreana de Medio Ambiente y Seguridad Marina",
    period: "2021.06 - actualidad",
  },
  {
    role: "Miembro del Comité de Evaluación",
    org: "Grupo de Evaluación de Innovación en Tecnología Industrial, Ministerio de Comercio, Industria y Energía",
    period: "2017 - actualidad",
  },
  {
    role: "Asesor de Políticas",
    org: "Guardia Costera Regional de Namhae",
    period: "2018.03 - actualidad",
  },
  {
    role: "Miembro del Comité",
    org: "Consejo de Educación Marítima de la Ciudad Metropolitana de Busan",
    period: "2022.03 - actualidad",
  },
  {
    role: "Miembro del Comité",
    org: "Grupo Asesor de Educación en Seguridad Marítima y Pesquera, Ministerio de Océanos y Pesca",
    period: "2022.12 - actualidad",
    images: [
      "/images/evidence/mof-advisory-appointment-2022-01.jpg",
      "/images/evidence/mof-advisory-appointment-2022-02.jpg",
    ],
  },
  {
    role: "Miembro del Comité de Evaluación, Programas Nacionales de I+D Interministeriales IRIS",
    org: "Servicio Nacional de Información en Ciencia y Tecnología",
    period: "2024 - actualidad",
  },
  {
    role:
      "Miembro del Comité, Proyecto de Introducción de Simuladores de Maniobra para la Formación de Personal de la Ruta Ártica",
    org: "Ministerio de Océanos y Pesca",
    period: "2025.10 - actualidad",
  },
];

export const passengerTraining: import("../en/experience").PassengerTrainingBlock = {
  kicker: "2001 – actualidad · Profesor responsable de los cursos de buques de pasaje",
  title: "Equipos de formación para buques de pasaje del KIMFT",
  body:
    "Equipos de práctica de los cursos de buques de pasaje que dirijo como profesor responsable desde 2001. Pulse una tarjeta para ver las fotos y el vídeo de cada equipo.",
  groups: [
    {
      title: "MES: manga vertical",
      desc: "Los alumnos bajan por la manga vertical sobre la piscina hasta la balsa salvavidas.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-liferaft.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-entrance.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-sign.jpg" },
      ],
    },
    {
      title: "MES: rampa inclinada",
      desc: "Los alumnos se deslizan hasta la plataforma inflable y la balsa salvavidas.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-overview.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-top.jpg" },
        { src: "/images/evidence/passenger-ship-mes-slide-2023-poster.jpg", video: "/videos/evidence/passenger-ship-mes-slide-2023.mp4" },
      ],
    },
    {
      title: "Balsas salvavidas inflables y zafas hidrostáticas",
      desc: "Paso a paso: zafado automático y manual, lanzamiento, inflado y adrizado de una balsa volcada.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-1.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-2.jpg" },
      ],
    },
    {
      title: "Simulador de guiado y evacuación de pasajeros",
      desc: "Un pasillo de buque de pasaje para guiar evacuaciones en oscuridad y humo, búsqueda y traslado de heridos.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-sign.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-board.jpg" },
      ],
    },
    {
      title: "Formación en evacuación de pasajeros con RV",
      desc: "Práctica repetida guiando a los pasajeros a un lugar seguro en un buque virtual.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-vr-headset.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-vr-screen.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026-poster.jpg", video: "/videos/evidence/passenger-ship-vr-training-2026.mp4" },
      ],
    },
    {
      title: "Simulador de escora del buque",
      desc: "Sentir la escora del buque en el propio cuerpo mientras se aprenden las rutas de evacuación.",
      media: [
        { src: "/images/evidence/passenger-ship-incline-trainer-2026.jpg" },
      ],
    },
    {
      title: "Clase del curso de buques de pasaje",
      desc: "Principios de seguridad y gestión de multitudes antes de las prácticas.",
      media: [
        { src: "/images/evidence/passenger-ship-vr-lecture-2026.jpg" },
      ],
    },
    {
      title: "Señales de seguridad a bordo",
      desc: "Abandono del buque, uso de mangas y rampas, puesta a flote de balsas, hombre al agua, señales de salvamento y de seguridad.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-poster-chutes-slides.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-liferaft-launching.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-inflatable-liferafts.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-abandon-ship.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-man-overboard.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-life-saving-signals.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-poster-know-your-signs.jpg" },
      ],
    },
  ],
};
