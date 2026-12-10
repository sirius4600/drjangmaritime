export interface ExperienceEntry {
  period: string;
  role: string;
  org: string;
  detail?: string;
  images?: string[];
  video?: { src: string; poster: string };
}

export const experience: ExperienceEntry[] = [
  {
    period: "2024.07 - 2025.06",
    role: "Visiting Researcher",
    org: "University of Missouri (MU), USA",
  },
  {
    period: "2020.09 - 2022.12",
    role: "Director, Education & Training Headquarters",
    org: "Korea Institute of Maritime and Fisheries Technology",
  },
  {
    period: "2014.08 - 2015.12",
    role: "Director, Planning & Coordination Office",
    org: "Korea Institute of Maritime and Fisheries Technology",
  },
  {
    period: "2013.02 - 2014.07",
    role: "Head, New Growth Education Division & Offshore Plant Workforce Development Center",
    org: "Korea Institute of Maritime and Fisheries Technology",
  },
  {
    period: "2010.01 - 2013.01",
    role: "Team Lead, Workforce Training (now Ocean Polytech Team)",
    org: "Korea Institute of Maritime and Fisheries Technology",
  },
  {
    period: "2006.01 - 2009.01",
    role: "Team Lead, Strategic Planning / Innovation Planning",
    org: "Korea Institute of Maritime and Fisheries Technology",
    detail:
      "Planned and led the project to relocate and rebuild KIMFT's main headquarters from Nam-gu to Yeongdo-gu, Busan.",
    images: ["/images/evidence/kimft-opening-2011.jpg"],
  },
  {
    period: "2001.06 - present",
    role: "Professor",
    org: "Korea Institute of Maritime and Fisheries Technology",
    detail:
      "Responsible professor for passenger-ship safety and VTS international certification training since 2001 and 2005 respectively.",
  },
  {
    period: "1994.03 - 2001.05",
    role: "Deck Officer / Owner's Representative",
    org: "Hanjin Shipping",
    detail: "Took delivery of South Korea's first LNG carrier.",
  },
];

export const education = [
  {
    period: "2004 - 2018",
    degree: "Ph.D., Maritime Safety & Environment",
    school: "Korea Maritime and Ocean University",
  },
  {
    period: "2002 - 2004",
    degree: "M.Eng., Maritime Safety & Environment",
    school: "Korea Maritime and Ocean University",
  },
  {
    period: "1990 - 1994",
    degree: "B.Eng., Maritime Transportation Science",
    school: "Korea Maritime and Ocean University",
  },
];

export interface AffiliationEntry {
  role: string;
  org: string;
  period: string;
  images?: string[];
}

// Only roles explicitly marked "현재 / 현" (current) in the source CV.
export const currentAffiliations: AffiliationEntry[] = [
  {
    role: "President",
    org: "Korea Maritime Safety Promotion Association",
    period: "2023.12 - present",
  },
  {
    role: "Vice President",
    org: "Korean Institute of Navigation and Port Research",
    period: "2026.01 - present",
  },
  {
    role: "Advisor / Committee Member, IMO Experts Committee",
    org: "Ministry of Oceans and Fisheries (Maritime Safety Policy Division)",
    period: "2023.12 - present",
  },
  {
    role: "Committee Member, Regulatory Innovation Committee",
    org: "Ministry of Oceans and Fisheries (Shipping, Maritime & Port Division)",
    period: "2021.03 - present",
  },
  {
    role: "Education Policy Committee Chair & Editorial Board Member",
    org: "Korean Society of Marine Environment & Safety",
    period: "2021.06 - present",
  },
  {
    role: "Evaluation Committee Member",
    org: "Industrial Technology Innovation Evaluation Group, Ministry of Trade, Industry and Energy",
    period: "2017 - present",
  },
  {
    role: "Policy Advisor",
    org: "Namhae Regional Coast Guard",
    period: "2018.03 - present",
  },
  {
    role: "Committee Member",
    org: "Busan Metropolitan City Maritime Education Council",
    period: "2022.03 - present",
  },
  {
    role: "Committee Member",
    org: "Maritime Safety Education Advisory Group, Ministry of Oceans and Fisheries",
    period: "2022.12 - present",
    images: [
      "/images/evidence/mof-advisory-appointment-2022-01.jpg",
      "/images/evidence/mof-advisory-appointment-2022-02.jpg",
    ],
  },
  {
    role: "Evaluation Committee Member, IRIS Cross-Ministry National R&D Programs",
    org: "National Science & Technology Information Service",
    period: "2024 - present",
  },
  {
    role: "Committee Member, Simulator Introduction Project for Arctic-Route Training",
    org: "Ministry of Oceans and Fisheries",
    period: "2025.10 - present",
  },
];

export interface PassengerTrainingBlock {
  kicker: string;
  title: string;
  body: string;
  groups: {
    title: string;
    desc: string;
    media: { src: string; video?: string }[];
  }[];
}

export const passengerTraining: PassengerTrainingBlock = {
  kicker: "2001 – present · Responsible professor, passenger-ship courses",
  title: "KIMFT Passenger Ship Training Equipment",
  body:
    "Hands-on training equipment used in the passenger-ship courses I have led as responsible professor since 2001. Tap a card to see that equipment's photos and video.",
  groups: [
    {
      title: "MES vertical chute",
      desc: "Trainees descend the vertical chute over the pool into the liferaft below.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-liferaft.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-entrance.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-sign.jpg" },
      ],
    },
    {
      title: "MES inclined slide",
      desc: "Trainees slide down to the inflatable platform and liferaft.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-overview.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-top.jpg" },
        { src: "/images/evidence/passenger-ship-mes-slide-2023-poster.jpg", video: "/videos/evidence/passenger-ship-mes-slide-2023.mp4" },
      ],
    },
    {
      title: "Inflatable liferafts & hydrostatic release units",
      desc: "Step by step: automatic and manual release, launching, inflating and righting a capsized raft.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-1.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-2.jpg" },
      ],
    },
    {
      title: "Passenger guidance & evacuation trainer",
      desc: "A mock passenger-ship corridor for guiding evacuation in darkness and smoke, search and casualty transfer.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-sign.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-board.jpg" },
      ],
    },
    {
      title: "VR passenger evacuation training",
      desc: "Repeated practice leading passengers to safety on a virtual passenger ship.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-vr-headset.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-vr-screen.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026-poster.jpg", video: "/videos/evidence/passenger-ship-vr-training-2026.mp4" },
      ],
    },
    {
      title: "Ship-heel (inclination) trainer",
      desc: "Feel a heeling ship first-hand while learning evacuation routes.",
      media: [
        { src: "/images/evidence/passenger-ship-incline-trainer-2026.jpg" },
      ],
    },
    {
      title: "Passenger-ship course lecture",
      desc: "Principles of passenger-ship safety and crowd management before hands-on drills.",
      media: [
        { src: "/images/evidence/passenger-ship-vr-lecture-2026.jpg" },
      ],
    },
    {
      title: "Shipboard safety signs",
      desc: "Abandon ship, chute/slide use, liferaft launching, man overboard, life-saving signals, safety signs.",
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
