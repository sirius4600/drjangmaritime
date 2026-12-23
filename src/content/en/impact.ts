export interface ImpactEntry {
  date: string;
  category: string;
  title: string;
  detail: string;
  images?: string[];
}

// Dated, verifiable milestones drawn directly from the CV and ministry
// commendation dossier. Standing in for a live "recently updated" feed
// until an editorial pipeline exists (see content/README).
export const impactTimeline: ImpactEntry[] = [
  {
    date: "2022 - Present",
    category: "International Cooperation",
    title: "IMO–Korea Global Onboard Training Programme for Asia-Pacific Officers",
    detail:
      "Delivering the Global Onboard Training Programme annually at KIMFT since 2022 — a joint technical-cooperation initiative with IMO, Korea's Ministry of Oceans and Fisheries, and Busan Metropolitan City for Asia-Pacific maritime officers.",
    images: [
      "/images/evidence/gobt-group-2022.jpg",
      "/images/evidence/gobt-certificate-2022.jpg",
      "/images/evidence/gobt-plaque-2022.jpg",
    ],
  },
  {
    date: "2025.12",
    category: "VTS",
    images: ["/images/evidence/iala-g1195-vts-english-2025-cover.jpg", "/images/evidence/iala-g1195-vts-english-2025-page.jpg"],
    title: "Led the IALA VTS English Communication Competency Testing Guideline",
    detail:
      "Worked with the Korea Coast Guard to establish IALA's international guideline for assessing VTS operators' spoken English, the first such standard built on AI-based testing.",
  },
  {
    date: "2025.10",
    category: "MASS & AI",
    images: ["/images/evidence/mdpi-mass-risk-2025-cover.jpg", "/images/evidence/mdpi-mass-risk-2025-page.jpg"],
    title: "Published on MASS training and regulatory readiness",
    detail:
      "Co-authored 'Risk Management Challenges in Maritime Autonomous Surface Ships (MASSs): Training and Regulatory Readiness' in MDPI Applied Sciences (SCIE).",
  },
  {
    date: "2025.10",
    category: "Arctic Route",
    title: "Joined the Arctic-route simulator training committee",
    detail:
      "Appointed to the Ministry of Oceans and Fisheries committee introducing ship-handling simulators for Arctic-route operator training.",
  },
  {
    date: "2026.01",
    category: "Academic Activity",
    title: "Elected Vice President, Korean Institute of Navigation and Port Research",
    detail:
      "Serves as Vice President of Korea's principal academic society for navigation and port research, and as editor (Chair, Education Policy Committee) of the Korean Society of Marine Environment & Safety.",
  },
  {
    date: "2016",
    category: "International Cooperation",
    title: "Courtesy Meeting with the IALA Secretary-General — Korean Delegation",
    detail:
      "Met with the IALA Secretary-General alongside the Korean delegation, part of his ongoing role as an IALA advisor since 2011.",
    images: ["/images/evidence/iala-secretary-general-korea-delegation-2016.jpg"],
  },
  {
    date: "2017",
    category: "Media",
    title: "Featured on the job-introduction program \"Today's Job\" — VTS Officer episode",
    detail:
      "Appeared on worktv's career-introduction series \"Today's Job\" to introduce the vessel traffic service (VTS) operator profession to the public.",
    images: ["/images/evidence/worktv-broadcast-2017.jpg"],
  },
  {
    date: "2026.11",
    category: "Policy Advisory",
    title: "Certificate of Appreciation from the Commissioner General of the Korea Coast Guard",
    detail:
      "Received a certificate of appreciation from the Commissioner General of the Korea Coast Guard at the extraordinary meeting of the South Sea Regional Coast Guard Policy Advisory Committee (Nov 30, 2026), in recognition of my work as a policy advisor to the South Sea Regional Coast Guard since 2018.",
    images: [
      "/images/evidence/south-sea-kcg-appreciation-2026-award.jpg",
      "/images/evidence/south-sea-kcg-appreciation-2026-certificate.jpg",
      "/images/evidence/south-sea-kcg-appreciation-2026-group.jpg",
    ],
  },
  {
    date: "2026.11",
    category: "VTS",
    title: "Judge, 2026 Best VTS Operator Competition",
    detail:
      "For the second year running, served as a judge evaluating the VTS skills of nine finalists, selected through two preliminary rounds, at the Korea Coast Guard's 2026 Best Vessel Traffic Service Operator Competition, held at the Korea Coast Guard Academy in Yeosu. The winner is promoted by one rank; this year it went to an operator from Mokpo Regional VTS. I first proposed holding this competition about ten years ago.",
    images: [
      "/images/evidence/best-vts-operator-contest-2026-judge.jpg",
      "/images/evidence/best-vts-operator-contest-2026-all.jpg",
      "/images/evidence/best-vts-operator-contest-2026-hall.jpg",
      "/images/evidence/best-vts-operator-contest-2026-group.jpg",
    ],
  },
  {
    date: "2026.11",
    category: "Maritime Safety",
    title: "Judge, 2026 Maritime Safety Content Contest",
    detail:
      "Served as a judge for the nationwide 2026 Maritime Safety Content Contest, jointly organized by the Ministry of Oceans and Fisheries, the Korea Coast Guard and the Korea Maritime Transportation Safety Authority (KOMSA), evaluating entries in five categories: drawings, AI designs, AI short-form videos, emoticons and maritime traffic safety radio.",
    images: [
      "/images/news/2026-maritime-safety-content-contest-poster.jpg",
    ],
  },
  {
    date: "2025.11",
    category: "VTS",
    title: "Judge, 2025 Best VTS Operator Competition",
    detail:
      "Served as a judge evaluating the operators' VTS skills at the Korea Coast Guard's 2025 Best Vessel Traffic Service Operator Competition, held at the Korea Coast Guard Academy.",
    images: [
      "/images/evidence/kcg-vts-competition-group-2025-01.jpg",
      "/images/evidence/kcg-vts-competition-group-2025-02.jpg",
      "/images/evidence/kcg-vts-competition-judge-seat-2025.jpg",
    ],
  },
];

export const impactPillars = [
  {
    title: "National Workforce Development",
    description:
      "Built and ran the Ocean Polytech mariner-training program and the Maritime High School 2+1 track, and contributed to four training-vessel renewals and the establishment of KIMFT's Ocean Plant Center and its Mokpo branch campus.",
  },
  {
    title: "International Cooperation",
    description:
      "IMO Assembly, Council and Sub-committee advisor since 2005; IALA advisor since 2011; government shipping-talks advisor to Mongolia, Russia, Norway and Denmark.",
  },
  {
    title: "VTS Field Development",
    description:
      "Built Korea's VTS international certification curriculum, authored the VTS White Paper, exported VTS training to Algeria, led the world's first AI-based international VTS English assessment standard, and authored the NCS training textbook.",
  },
  {
    title: "Safety Education & Research",
    description:
      "Responsible professor for passenger-ship safety training since 2001; built Korea's first LNG-carrier, ECDIS and ISPS training curricula; 50+ national R&D studies on maritime safety.",
  },
];
