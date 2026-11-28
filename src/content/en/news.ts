export type NewsCategory =
  | "imo"
  | "iala"
  | "safety"
  | "mass"
  | "cyber"
  | "green"
  | "enav"
  | "seafarer";

export interface NewsItem {
  id: string;
  category: NewsCategory;
  title: string;
  summary: string;
  date: string;
  source: string;
  sourceUrl: string;
}

// Fixed display order for category filters/icons. When adding a new
// category, add it to the NewsCategory union above and here.
export const newsCategories: NewsCategory[] = [
  "imo",
  "iala",
  "safety",
  "mass",
  "cyber",
  "green",
  "enav",
  "seafarer",
];

// Curated, periodically refreshed snapshot of international maritime
// developments (IMO, IALA and the wider industry). Each item links back to
// its primary source. Last refreshed 2026-08.
export const newsItems: NewsItem[] = [
  {
    id: "net-zero-framework",
    category: "imo",
    title: "IMO Net-Zero Framework talks to resume in late 2026",
    summary:
      "The IMO Net-Zero Framework, approved at MEPC 83 in April 2025, was not adopted at the extraordinary session after member states failed to reach consensus. Built around a global fuel standard and an emissions-trading mechanism, the reconvened session is expected around October 2026.",
    date: "2026.08",
    source: "IMO Media Centre",
    sourceUrl:
      "https://www.imo.org/en/mediacentre/pressbriefings/pages/imo-net-zero-shipping-talks-to-resume-in-2026.aspx",
  },
  {
    id: "iala-e-navigation-s100",
    category: "iala",
    title: "IALA accelerates e-Navigation's shift to the S-100 standard",
    summary:
      "IALA's e-Bulletin highlighted the final MaDaMe project seminar on transitioning to the S-100 digital chart and navigation-data framework, alongside the significance of the next-generation S-200 product specifications, underscoring the industry's push toward a fully digital navigation ecosystem.",
    date: "2026.06",
    source: "IALA e-Bulletin",
    sourceUrl: "https://www.iala.int/e-bulletin/",
  },
  {
    id: "msc111-safety",
    category: "safety",
    title:
      "MSC 111 adopts sweeping updates to dangerous-goods, inspection and training rules",
    summary:
      "IMO's Maritime Safety Committee (111th session, May 2026) adopted IMDG Code Amendment 43-26 (in force 1 Jan 2028), a revised Enhanced Survey Programme (ESP Code) for tankers and bulk carriers, and a higher standard crew weight (90kg) under the IP Code. Guidelines for training crews on methanol-, ethanol-, ammonia- and hydrogen-fuelled ships were also approved.",
    date: "2026.05",
    source: "Britannia P&I Club",
    sourceUrl:
      "https://britanniapandi.com/2026/06/imo-maritime-safety-committee-update-111/",
  },
  {
    id: "mass-code",
    category: "mass",
    title: "IMO adopts the world's first Code for autonomous ships",
    summary:
      "MSC 111 adopted the non-mandatory international MASS Code for cargo ships, which entered into force on 1 July 2026. It embeds risk assessment into the approval process and sets out interaction with Remote Operation Centres, while preserving the master's responsibility to intervene even without crew aboard. A mandatory Code is targeted after an Experience-Building Phase, from 2032.",
    date: "2026.07",
    source: "DNV",
    sourceUrl: "https://www.dnv.com/news/2026/imo-mcs-111-new-mass-code-adopted/",
  },
  {
    id: "maritime-cyber-code",
    category: "cyber",
    title: "IMO targets 2028 for a dedicated Maritime Cyber Code",
    summary:
      "IMO's Facilitation Committee (FAL 50) agreed to develop a goal-based, non-mandatory Maritime Cyber Code covering ports, ships and the ship-port interface by 2028. Mandatory cybersecurity measures for Single Window security are being folded into the FAL Convention, targeted for adoption at FAL 51.",
    date: "2026.06",
    source: "DNV",
    sourceUrl: "https://www.dnv.com/news/2026/imos-facilitation-committee-fal-50/",
  },
  {
    id: "green-fuel-race",
    category: "green",
    title:
      "The alternative-fuel race: LNG leads as methanol and ammonia close in",
    summary:
      "As of 2026, LNG-fuelled ships lead with 600+ vessels in operation and 1,300+ on order, capturing roughly two-thirds of new alternative-fuel orders. Methanol is growing fast in container and car-carrier segments, while ammonia projects are multiplying despite toxicity and corrosion challenges. Nuclear propulsion remains a long-term prospect, held back by regulatory gaps.",
    date: "2026.08",
    source: "Ship Universe",
    sourceUrl:
      "https://www.shipuniverse.com/the-great-green-fuel-race-in-2026-lng-methanol-ammonia-and-the-nuclear-option/",
  },
  {
    id: "vdes-solas",
    category: "enav",
    title: "VDES recognised under SOLAS as the satellite era begins",
    summary:
      "In May 2026, IMO's Maritime Safety Committee agreed to recognise VDES (VHF Data Exchange System) as an alternative to AIS under SOLAS, effective 1 January 2028. Satellites carrying VDES payloads from Space Norway and Lusospace have successfully reached orbit, marking the start of satellite-based e-Navigation infrastructure.",
    date: "2026.05",
    source: "VDES Alliance",
    sourceUrl:
      "https://www.vdes-alliance.org/index.php/category/news-about-vdes/",
  },
  {
    id: "officer-shortage-2026",
    category: "seafarer",
    title: "Seafarer Workforce Report: shortfall of 39,100 officers, and counting",
    summary:
      "The 2026 BIMCO/ICS Seafarer Workforce Report (released 25 June 2026) puts the current shortage of STCW-certified officers at 39,100, with a further 113,735 needed by 2030 as the fleet grows and demand for certified crew rises 35% versus 2021. It calls for an average of 22,747 new officers a year through 2030, alongside stronger recruitment, training and retention.",
    date: "2026.06",
    source: "BIMCO / ICS",
    sourceUrl:
      "https://www.bimco.org/news-insights/press-media/press-releases/2026/0625-workforce-report/",
  },
  {
    id: "mlc-2025-amendments",
    category: "seafarer",
    title: "2025 MLC amendments strengthen seafarer protection, in force 2027",
    summary:
      "Amendments to the Maritime Labour Convention, due to enter into force in late December 2027, formalise seafarers' right to non-discriminatory shore leave, expand shipowners' repatriation obligations (travel, lodging, meals and medical costs), explicitly prohibit shipboard violence and harassment, and require gender-specific hygiene provisions and confidential, retaliation-free grievance handling.",
    date: "2025.06",
    source: "West of England P&I Club",
    sourceUrl:
      "https://www.westpandi.com/news-and-resources/news/june-2025/amendments-to-the-maritime-labour-convention-adopt/",
  },
    {
    id: "imo-marine-geoengineering-frameworks",
    category: "imo",
    title: "IMO adopts assessment frameworks for marine geoengineering research",
    summary: "Meeting October 5–9, 2026, Parties to the London Convention and Protocol adopted new assessment frameworks for ocean fertilization, alkalinity enhancement, and biomass sinking. The frameworks help governments evaluate whether proposed marine geoengineering research is legitimate science and can proceed without unacceptable environmental risks, providing standardized screening, risk assessment, and decision-making processes.",
    date: "2026.10.21",
    source: "International Maritime Organization",
    sourceUrl: "https://www.imo.org/en/mediacentre/pages/default.aspx",
  },
  {
    id: "first-commercial-green-ammonia-bunkering",
    category: "green",
    title: "World's first commercial ship-to-ship green ammonia bunkering completed",
    summary: "On October 13, 2026, the world's first commercial ship-to-ship green ammonia bunkering was completed at Zhoushan Port, China, transferring 1,000 tons of green ammonia to a 210,000-DWT bulk carrier. Energy China says the operation demonstrates commercial deployment across the entire deep-sea shipping value chain—production, storage, transport, bunkering, and onboard use—offering a real-world model for scaling green marine fuels.",
    date: "2026.10.21",
    source: "Marine Log",
    sourceUrl: "https://marinelog.com/news/energy-china-in-world-first-commercial-ship-to-ship-green-ammonia-bunkering",
  },
  {
    id: "maritime-cyber-extortion-n0n",
    category: "cyber",
    title: "Cyber extortion group lists 38 maritime organizations with ransom deadline",
    summary: "On October 12, 2026, cyber extortion group n0n listed 38 maritime and logistics organizations across 18 countries on its dark web leak site, with ransom demands ranging from $2.4 million to $14 million and a deadline of October 19, 2026. Targets include container terminals, shipping lines, port IT providers, and logistics companies. Cybersecurity firms warn the incident may trace to a common vendor breach affecting operational and commercial data.",
    date: "2026.10.21",
    source: "Safety4Sea",
    sourceUrl: "https://safety4sea.com/cyber-extortion-group-targets-38-maritime-organizations/",
  },
  {
    id: "kmp-batumandi-ferry-fire-indonesia",
    category: "safety",
    title: "Ferry fire near Merak Port renews Indonesia safety scrutiny",
    summary: "The KMP Batumandi ferry caught fire in the approach channel to Merak Port, Cilegon, on October 20, 2026. All passengers and crew were evacuated safely with no fatalities reported. The incident, occurring at approximately 16:15 WIB while en route from Bakauheni to Merak, has renewed attention on domestic ferry safety standards in Indonesia.",
    date: "2026.10.23",
    source: "Tempo.co",
    sourceUrl: "https://en.tempo.co/read/2121998/kmp-batumandi-ferry-fire-raises-concerns-over-indonesias-maritime-safety",
  },
  {
    id: "uscg-nvic-02-26-maritime-cyber-guidance",
    category: "cyber",
    title: "Coast Guard issues NVIC 02-26 maritime cybersecurity implementation guidance",
    summary: "The U.S. Coast Guard released Navigation and Vessel Inspection Circular 02-26 on October 21, 2026, providing detailed compliance guidance for the 2025 maritime cybersecurity rule under 33 CFR Part 101, Subpart F. The circular includes section-by-section recommendations, sample Cybersecurity Officer designation letters, and templates to help U.S.-flagged vessels, port facilities, and Outer Continental Shelf facilities meet requirements, with cybersecurity plans due by July 16, 2027.",
    date: "2026.10.23",
    source: "U.S. Coast Guard / Executive Gov",
    sourceUrl: "https://www.executivegov.com/articles/coast-guard-maritime-cybersecurity-guidance",
  },
  {
    id: "shanghai-melbourne-green-corridor-implementation",
    category: "green",
    title: "Shanghai–Melbourne Green Shipping Corridor Enters Implementation Phase",
    summary: "The Port of Shanghai, Port of Melbourne, and C40 Cities launched an implementation plan for their green shipping corridor on October 21, 2026. The plan targets low-carbon container ships by 2035, with Shanghai setting a goal of one million tonnes annual bunkering capacity for green methanol and biofuels. Key measures include shore power infrastructure, voyage optimization through digitalization, and supply chain cooperation that could be replicated across other Australia–Asia trade routes.",
    date: "2026.10.24",
    source: "SAFETY4SEA",
    sourceUrl: "https://safety4sea.com/shanghai-melbourne-green-shipping-corridor-enters-implementation-phase",
  },
  {
    id: "china-green-shipping-corridor-leadership-gmf",
    category: "green",
    title: "China Now Linked to Nearly One-Fifth of Global Green Shipping Corridors",
    summary: "A Global Maritime Forum report released October 22, 2026, reveals that China has rapidly become a global leader in green shipping corridors, with nearly one-fifth of worldwide corridor initiatives connecting to a Chinese port. The report identifies China's growing capabilities in green methanol and ammonia production as key factors supporting green corridor development, positioning the country as a central node in the emerging network of decarbonized maritime routes.",
    date: "2026.10.24",
    source: "Global Maritime Forum",
    sourceUrl: "https://www.manifoldtimes.com/news/report-china-linked-to-nearly-one-fifth-of-global-green-shipping-corridor-initiatives/",
  },
  {
    id: "imo-blue-solutions-southeast-asia-launch",
    category: "green",
    title: "IMO Launches Blue Solutions Project for Southeast Asian Port Decarbonization",
    summary: "IMO launched the Blue Solutions project on October 23 at the ASEAN Maritime Transport Working Group meeting in Phnom Penh to support maritime decarbonization across six Southeast Asian countries. The initiative, funded by Germany's International Climate Initiative with EUR 5.9 million for Phase 1, will run until January 2031 and focus on port and vessel electrification, cleaner technologies, and developing greenhouse gas emission baselines in Cambodia, Indonesia, Malaysia, the Philippines, Thailand, and Vietnam.",
    date: "2026.10.25",
    source: "IMO",
    sourceUrl: "https://www.imo.org/en/mediacentre/pages/whatsnew-2514.aspx",
  },
  {
    id: "imo-remote-inspection-esp-code-framework",
    category: "safety",
    title: "IMO Adopts Remote Inspection Framework for Bulk Carriers and Oil Tankers",
    summary: "IMO adopted amendments to the 2011 ESP Code through Resolution MSC.584(111), establishing a standardized framework for using Remote Inspection Techniques during surveys of bulk carriers and oil tankers. The new requirements, which enter into force January 1, 2028, replace the previous case-by-case approval process with comprehensive standards covering RIT systems certification, service provider approval, and survey execution for close-up structural inspections.",
    date: "2026.10.25",
    source: "SAFETY4SEA",
    sourceUrl: "https://safety4sea.com/imo-adopts-new-framework-for-remote-inspections-of-bulk-carriers-and-oil-tankers/",
  },
  {
    id: "uscg-nvic-02-26-cyber-guidance-release",
    category: "cyber",
    title: "U.S. Coast Guard Issues NVIC 02-26 Cybersecurity Implementation Guidance",
    summary: "The U.S. Coast Guard released Navigation and Vessel Inspection Circular 02-26 on October 23 to guide maritime operators in complying with federal cybersecurity regulations under 33 CFR Part 101, Subpart F. The circular provides templates and methods for U.S.-flagged vessels, port facilities, and Outer Continental Shelf facilities regulated under the Maritime Transportation Security Act, with cybersecurity plans due July 16, 2027.",
    date: "2026.10.25",
    source: "U.S. Coast Guard",
    sourceUrl: "https://industrialcyber.co/transport/us-coast-guard-releases-nvic-02-26-to-guide-maritime-operators-on-cybersecurity-plans-it-and-ot-risk-assessments/",
  },
  {
    id: "wmd-parallel-event-busan-2026",
    category: "imo",
    title: "Maritime leaders call for stronger implementation at World Maritime Day Parallel Event in Busan",
    summary: "International delegates meeting in Busan, Republic of Korea (26-27 October) called for stronger national action and international cooperation to ensure global shipping regulations are effectively implemented. IMO Secretary-General outlined 2026 milestones including adoption of the voluntary MASS Code, approval of the IMO Strategy on Maritime Digitalization, and progress on safety guidelines for alternative fuels. IMO completed its first global audit cycle, assessing 168 Member States (94% of membership) on implementation of maritime regulations.",
    date: "2026.10.30",
    source: "IMO",
    sourceUrl: "https://www.imo.org/en/mediacentre/pressbriefings/pages/world-maritime-day-parallel-event-2026.aspx",
  },
  {
    id: "iala-vdes-satellite-workshop-tokyo-2026",
    category: "enav",
    title: "IALA to convene Workshop on Satellite VDES in Tokyo",
    summary: "The International Organization for Marine Aids to Navigation, in partnership with Japan Coast Guard, Ocean Policy Research Institute, and Sasakawa Peace Foundation, will host a Workshop on VDES Satellites in Tokyo from 10 to 13 November 2026. The workshop addresses satellite-based VHF Data Exchange System, a key technology for future maritime radiocommunication and e-navigation infrastructure.",
    date: "2026.10.30",
    source: "IALA",
    sourceUrl: "https://events.iala-aism.org/",
  },
  {
    id: "india-alternative-fuel-hub-study-imo-2026",
    category: "green",
    title: "Study identifies pathway for India to develop competitive alternative marine fuel hub",
    summary: "India has the potential to become a competitive regional hub for alternative marine fuels, according to a new study released on 27 October. The Study on Potential Demand and Pricing of Alternative Marine Fuels in India identifies a phased pathway for India to develop its alternative fuel infrastructure and supply capabilities to support maritime decarbonization in the region.",
    date: "2026.10.30",
    source: "IMO",
    sourceUrl: "https://www.imo.org/en/mediacentre/pages/whatsnew.aspx",
  },
  {
    id: "blue-initiative-maritime-vulnerability-database",
    category: "cyber",
    title: "Blue Initiative Launches Maritime-Specific Vulnerability Database",
    summary: "An industry coalition including Cydome, Rakuten Maritime, Bureau Veritas, ClassNK, and MTS-ISAC launched the Blue Initiative on October 26, offering a free public database of cyber vulnerabilities affecting maritime IT and OT systems. The Maritime Vulnerabilities Repository addresses the challenge of identifying relevant risks from over 350,000 published CVEs, launching with 29,505 vulnerabilities tracked, including 2,004 rated critical and 37 affecting maritime-only systems.",
    date: "2026.11.02",
    source: "Infosecurity Magazine",
    sourceUrl: "https://www.infosecurity-magazine.com/news/blue-initiative-maritime/",
  },
  {
    id: "india-green-maritime-tools-inmarco-2026",
    category: "green",
    title: "India Launches Carbon Emission and Shore Power Assessment Tools",
    summary: "India's Director General of Maritime Administration unveiled two digital tools at INMARCO 2026 on October 27 to support decarbonization planning. Developed by the National Centre of Excellence in Green Ports and Shipping at TERI, the tools assess vessel CO₂ emissions with indicative carbon costs and evaluate shore power implementation benefits, supporting Maritime India Vision 2030 objectives.",
    date: "2026.11.02",
    source: "Maritime Gateway",
    sourceUrl: "https://www.maritimegateway.com/green-maritime-digital-tools-launched-to-assess-ship-emissions-and-shore-power/",
  },
  {
    id: "nimasa-itf-seafarer-wellbeing-mou-africa-first",
    category: "seafarer",
    title: "Nigeria Signs Africa's First Seafarer Mental Health MoU with ITF",
    summary: "The Nigerian Maritime Administration and Safety Agency (NIMASA) and the International Transport Workers' Federation signed a landmark MoU on October 26 to promote seafarer mental health and wellbeing through training and capacity building. The agreement, described by ITF as the first of its kind in Africa, includes a three-day Train the Trainers Programme on stress management and will integrate wellbeing modules into maritime training curricula across Nigerian institutions.",
    date: "2026.11.02",
    source: "Ships & Ports",
    sourceUrl: "https://shipsandports.com.ng/nimasa-itf-seal-landmark-deal-to-boost-seafarers-mental-health",
  },
  {
    id: "imo-council-138-shipping-security-mandate",
    category: "imo",
    title: "IMO Council 138 concludes with seafarer protection pledge and SG mandate extension",
    summary: "The IMO Council's 138th session, held November 2–6 in London, condemned attacks on commercial shipping in conflict zones including the Strait of Hormuz and Black Sea, and reaffirmed the protection of seafarers from unlawful measures. Secretary-General Arsenio Dominguez highlighted decisions on maritime security, digital-systems funding, and governance reforms; the Council recommended extending his mandate. The session also addressed budget matters, technical cooperation, and the 2027 IMO Gender Equality Award.",
    date: "2026.11.11",
    source: "SAFETY4SEA",
    sourceUrl: "https://safety4sea.com/imo-reaffirms-commitment-to-protecting-international-shipping-routes-and-seafarers/",
  },
  {
    id: "west-africa-marine-pollution-mou-2026",
    category: "safety",
    title: "Six West African States Validate Draft Marine Pollution Response Agreement",
    summary: "Six West African countries—Cabo Verde, The Gambia, Guinea, Guinea-Bissau, Mauritania, and Senegal—have technically validated a draft Memorandum of Understanding to strengthen regional cooperation and mutual assistance during oil spills and marine pollution emergencies. The agreement, developed during a workshop in Banjul (November 2026), will cover over 1.2 million square kilometres of shared West African waters and supports implementation of the 1990 Oil Pollution Preparedness Convention.",
    date: "2026.11.17",
    source: "IMO",
    sourceUrl: "https://www.imo.org/",
  },
  {
    id: "pacific-sids-imo-workshops-fiji-2026",
    category: "imo",
    title: "Pacific Island States Strengthen IMO Implementation Through Fiji Workshops",
    summary: "Maritime officials from 10 Pacific Small Island Developing States participated in workshops held in Nadi, Fiji (November 2-10, 2026) focused on strengthening national frameworks to implement IMO instruments. Organized by IMO with the Maritime Safety Authority of Fiji under the IMO-Korea SMART-C Leaders Project, the workshops covered flag State implementation, port State control, and incorporation of SOLAS, MARPOL, and STCW conventions into national legislation.",
    date: "2026.11.17",
    source: "IMO",
    sourceUrl: "https://www.hellenicshippingnews.com/pacific-island-states-advance-implementation-of-imo-instruments/",
  },
  {
    id: "santos-port-cyber-attack-november-2026",
    category: "cyber",
    title: "Santos Port Authority Hit by Cyberattack, Systems Under Recovery",
    summary: "On 6 November 2026, Brazil's Port of Santos, Latin America's largest cargo port, suffered a cyberattack affecting administrative systems and internet access. As of 16 November, the Santos Port Authority reported main internal systems were in final testing phases; ship movements and cargo operations continued under alternative procedures. Brazil's Federal Police opened an investigation into the incident.",
    date: "2026.11.21",
    source: "Santos Port Authority",
    sourceUrl: "https://continuityofoperations.substack.com/p/another-port-cyber-attack-and-a-new",
  },
  {
    id: "india-seafarers-safety-initiative-eas-2026",
    category: "seafarer",
    title: "India Launches Seafarers' Safety Initiative at 21st East Asia Summit",
    summary: "On 17 November 2026 in Manila, Prime Minister Narendra Modi announced a Seafarers' Safety Initiative at the 21st East Asia Summit, proposing enhanced cooperation in joint training and emergency response among member nations. The announcement came as the IMO reported 130 verified attacks on commercial vessels in the Middle East and 25 confirmed seafarer deaths since the conflict began. Modi emphasized that maritime security and freedom of navigation are collective responsibilities for the region's prosperity.",
    date: "2026.11.21",
    source: "Prime Minister of India / Maritime Gateway",
    sourceUrl: "https://maritimegateway.com/india-launches-seafarers-safety-initiative-for-joint-training-and-emergency-response",
  },
  {
    id: "imo-mepc85-net-zero-framework-december-2026",
    category: "green",
    title: "IMO Net-Zero Framework Vote Scheduled for 4 December After MEPC 85",
    summary: "Nine major shipping associations issued a joint statement on 18 November 2026 urging governments to adopt the IMO Net-Zero Framework ahead of MEPC 85 (30 November–3 December 2026). The resumed extraordinary session for formal adoption is scheduled for 4 December, subject to MEPC 85 confirmation. The framework would establish global greenhouse gas regulations and pricing for ships over 5,000 GT, applying to 85% of global shipping emissions.",
    date: "2026.11.21",
    source: "IMO / Clean Shipping Coalition",
    sourceUrl: "https://cyprusshippingnews.com/2026/11/20/shipping-industry-urges-governments-to-agree-on-global-ghg-regulations-to-provide-regulatory-certainty-and-incentivize-maritime-decarbonization",
  },
  {
    id: "us-ports-cyberattack-surge-november-2026",
    category: "cyber",
    title: "US Ports Report Surge in Cyberattack Attempts",
    summary: "Major US ports are facing mounting cybersecurity threats, with the Port of Los Angeles blocking 120 million attempted cyberattacks in August 2026 alone. The Port of Corpus Christi reports receiving hundreds or thousands of daily attack attempts, while the Marshall Islands Maritime Administrator warned in early November of targeted cyberattacks on shipboard networks following investigations into suspected cyber incidents involving two US-bound vessels in August.",
    date: "2026.11.26",
    source: "Safety4Sea",
    sourceUrl: "https://safety4sea.com/us-ports-face-mounting-cybersecurity-threats/",
  },
  {
    id: "imo-mepc85-nzf-decision-november-2026",
    category: "green",
    title: "IMO Member States Face Critical Two Weeks on Net-Zero Framework",
    summary: "As IMO's MEPC 85 session opens in London from November 23-27 and November 30-December 4, 2026, the Clean Shipping Coalition calls on member states to adopt the Net-Zero Framework without further delay. The framework, intended to reduce shipping emissions, faces pressure after COP31 closed on November 22 without agreement. Industry stakeholders warn that continued delay risks creating a costly patchwork of national and regional climate rules.",
    date: "2026.11.26",
    source: "Cyprus Shipping News",
    sourceUrl: "https://cyprusshippingnews.com/2026/11/25/time-ticking-two-weeks-for-governments-to-green-light-framework-for-cutting-shipping-em/",
  },
  {
    id: "maersk-whitearmor-cyber-incident-november-2026",
    category: "cyber",
    title: "Maersk Confirms Data Theft from Legacy System Following WhiteArmor Claims",
    summary: "On November 11, 2026, Maersk confirmed unauthorized access and data extraction from a local legacy system inherited through a previous acquisition. The WhiteArmor ransomware group listed Maersk on its leak site on November 7, claiming to have stolen approximately 100 GB of data from the LF Logistics platform and demanding $5 million in Bitcoin within 30 days. Maersk stated that initial findings suggest no sensitive data were disclosed and that other systems and customer operations remain unaffected.",
    date: "2026.11.27",
    source: "Industrial Cyber",
    sourceUrl: "https://industrialcyber.co/ransomware/maersk-investigates-legacy-system-breach-after-whitearmor-ransomware-group-claims-100gb-logistics-data-theft/",
  },
  {
    id: "tanker-cyberattacks-investigation-november-2026",
    category: "cyber",
    title: "US Investigates Suspected Cyberattacks on 50 Commercial Tankers",
    summary: "US authorities are investigating suspected cyber incidents involving as many as 50 vessels carrying oil, liquefied petroleum gas, chemicals and other hazardous cargo, according to reports published November 23. The campaign appears to involve exploitation of Fortinet routers used in maritime networks, with some vessels receiving bomb threats or ransom demands. The Marshall Islands Maritime Administrator had previously warned of targeted shipboard network attacks in early November following investigations into suspected incidents involving two US-bound vessels in August 2026.",
    date: "2026.11.28",
    source: "The Wall Street Journal / Safety4Sea",
    sourceUrl: "https://dig.watch/updates/suspected-maritime-cyberattacks-security-concerns",
  },
  {
    id: "imo-nextwave-seafarers-cadet-training-workshop-2026",
    category: "seafarer",
    title: "IMO Hosts Global Workshop to Expand Cadet Training Opportunities",
    summary: "On November 20, IMO hosted the NextWave Seafarers Global Workshop in London, bringing together over 80 participants from more than 25 countries to address barriers to mandatory onboard training placements. Many aspiring maritime professionals face prolonged waiting periods to secure the sea-time required to complete their training and obtain professional qualifications. The BIMCO/ICS Seafarer Workforce Report 2026 highlights a growing shortage of qualified officers, underscoring the urgent need to expand the industry's talent pipeline through cooperation between governments, shipping companies and maritime training institutions.",
    date: "2026.11.28",
    source: "Safety4Sea",
    sourceUrl: "https://safety4sea.com/imo-seeks-to-expand-onboard-training-opportunities-for-cadets/",
  },
  {
    id: "imo-mepc85-net-zero-framework-vote-december-2026",
    category: "imo",
    title: "IMO MEPC 85 to decide Net-Zero Framework adoption in early December",
    summary: "The International Maritime Organization's Marine Environment Protection Committee 85th session runs from 30 November to 3 December 2026 in London, with a resumed extraordinary session scheduled for 4 December to vote on adopting the Net-Zero Framework. The framework would establish a global marine fuel standard combined with greenhouse-gas pricing for ships over 5,000 GT, representing about 85% of international shipping emissions. Nine industry bodies have called for governments to agree an achievable, enforceable regulatory framework after negotiations stalled in October 2025.",
    date: "2026.11.29",
    source: "Seatrade Maritime",
    sourceUrl: "https://www.seatrade-maritime.com/regulations/industry-calls-for-regulatory-stability-ahead-of-mepc",
  },
  {
    id: "south-korea-level4-autonomous-ships-2032-target",
    category: "mass",
    title: "South Korea targets fully unmanned Level 4 autonomous ships by 2032",
    summary: "South Korea's Ministry of Oceans and Fisheries announced on 28 October 2026 plans to develop core technologies for fully unmanned Level 4 autonomous ships by 2032, with a goal to lead global autonomous-ship market orders by 2035. The strategy includes verifying reliability in domestic and international waters before commercialization. The government also aims to reduce casualties from marine accidents by 30% by 2030 through AI-enhanced maritime safety measures and increase port productivity by 30% through automated port infrastructure at Gwangyang Port by 2029.",
    date: "2026.11.29",
    source: "Safety4Sea",
    sourceUrl: "https://safety4sea.com/south-korea-targets-fully-unmanned-autonomous-ship-technology-by-2032/",
  },
// --- daily-append-marker: the daily research job inserts new items just above this line. Do not remove or edit it. ---
];
