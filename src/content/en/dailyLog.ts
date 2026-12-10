export interface DailyLogArticle {
  outlet: string;
  date: string;
  title: string;
  summary: string;
  href: string;
  tag?: string;
  /** 기사 대표 그림(포스터·표지 등), public 경로 */
  image?: string;
  /** 지난 회차 자료: 올해 것과 헷갈리지 않게 회색으로 구분해 보여 준다 */
  past?: boolean;
}

export interface DailyLogEntry {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  location?: string;
  images?: string[];
  links?: { label: string; href: string }[];
  articles?: DailyLogArticle[];
  video?: { src: string; poster: string };
}

// Personal, occasional notes — not a formal CV record. See impact.ts for
// verified professional milestones; this is the human-interest counterpart.
export const dailyLogEntries: DailyLogEntry[] = [
  {
    id: "passenger-ship-training-facilities-2026-12",
    date: "2026.12.10",
    title: "Inside KIMFT's Passenger Ship Training Facilities",
    excerpt:
      "An overview of the training facilities behind the passenger ship course I have led since 2001: marine evacuation systems (chute and slide), liferafts, a passenger guidance and evacuation trainer, and VR evacuation training, where trainees learn by doing.",
    location: "Korea Institute of Maritime and Fisheries Technology (Busan)",
    body: [
      "Here is an overview of the hands-on training facilities used in the passenger ship course I have led as responsible professor since 2001. The photos and video were taken at the institute's training ground in February 2023.",
      "First, the marine evacuation systems (MES). Above the training pool we have both a vertical chute and an angled slide, each connected to an inflatable platform and liferaft below. Trainees put on lifejackets, remove shoes and sharp objects, and make the descent themselves. The attached video shows a ride down the angled slide into the liferaft, filmed from the trainee's point of view.",
      "Inflatable liferafts with hydrostatic release units (HRUs) sit in cradles just as they would on board, so trainees can work through the full sequence: automatic and manual release, launching, tugging the painter to inflate, and righting a capsized raft.",
      "The passenger guidance and evacuation trainer (14,700 × 6,500 mm, 10–20 trainees per session) is modelled on a passenger ship corridor. It is used to practise guiding passengers zone by zone to the muster station in blackout and fire-smoke conditions, moving through a listing passageway, searching for people left behind, and transferring casualties.",
      "In VR evacuation training, trainees wear a headset and repeatedly practise leading lifejacketed passengers to safety aboard a virtual passenger ship. Scenarios that are hard to recreate physically can be experienced again and again.",
      "The training-ground walls carry the same instruction panels found on real ships (abandon ship, using chutes and slides, liferaft launching and post-launch procedures, man overboard, life-saving signals, and safety signs), so nothing looks unfamiliar when trainees step aboard.",
      "In my view, passenger ship safety comes down to the actions crew members remember with their bodies in a critical moment. I will keep refining the course so these facilities translate into the competence needed at sea.",
    ],
    images: [
      "/images/evidence/passenger-ship-facility-2023-mes-chute-liferaft.jpg",
      "/images/evidence/passenger-ship-facility-2023-mes-slide-overview.jpg",
      "/images/evidence/passenger-ship-facility-2023-mes-slide-top.jpg",
      "/images/evidence/passenger-ship-facility-2023-mes-chute-entrance.jpg",
      "/images/evidence/passenger-ship-facility-2023-mes-chute-sign.jpg",
      "/images/evidence/passenger-ship-facility-2023-liferaft-hru-1.jpg",
      "/images/evidence/passenger-ship-facility-2023-liferaft-hru-2.jpg",
      "/images/evidence/passenger-ship-facility-2023-evacuation-room-sign.jpg",
      "/images/evidence/passenger-ship-facility-2023-evacuation-room-board.jpg",
      "/images/evidence/passenger-ship-facility-2023-vr-headset.jpg",
      "/images/evidence/passenger-ship-facility-2023-vr-screen.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-chutes-slides.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-liferaft-launching.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-inflatable-liferafts.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-abandon-ship.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-man-overboard.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-life-saving-signals.jpg",
      "/images/evidence/passenger-ship-facility-2023-poster-know-your-signs.jpg",
    ],
    video: {
      src: "/videos/evidence/passenger-ship-mes-slide-2023.mp4",
      poster: "/images/evidence/passenger-ship-mes-slide-2023-poster.jpg",
    },
  },
  {
    id: "kmoonshot-smr-kmou-visit-2026-12",
    date: "2026.12.08",
    title: "KMOU Maritime SMR Task Force Welcomes the K-Moonshot SMR Ship Team",
    excerpt:
      "As a member of the Maritime SMR Task Force at Korea Maritime & Ocean University, I welcomed the K-Moonshot SMR Ship team. Touring the training ship Hannara and our institute's simulators together, we agreed on the clear need to train seafarers who will operate SMR-powered ships.",
    location: "Korea Maritime & Ocean University · Korea Institute of Maritime and Fisheries Technology (Busan)",
    body: [
      "On Tuesday, December 8, as a member of the Maritime SMR Task Force under the President of Korea Maritime & Ocean University, I welcomed the K-Moonshot SMR Ship team (Ministry of Science and ICT / NST). Together we attended the Anchor Program industry–academia–research seminar lecture, \"K-Moonshot SMR Ship Mission Plan,\" in the KSA Lounge of the College of Maritime Sciences, and discussed how the task force and the K-Moonshot team can join forces.",
      "We then went aboard the university's training ship Hannara with the K-Moonshot team to look around the deck and engine room, and also toured our institute's ship-handling simulator and tanker experience simulator.",
      "Above all, everyone agreed that for SMR-powered ships to become reality, we must train in advance the seafarers who will operate them safely. One meeting was too short to cover everything, but I expect each further meeting to lead to deeper, more substantial results. My sincere thanks to the K-Moonshot SMR Ship team for visiting despite the rain and their busy schedules. I am also truly grateful to the crew and staff of the training ship Hannara, who welcomed us so warmly even though the ship was entering dry dock the very next day.",
    ],
    images: [
      "/images/evidence/kmoonshot-smr-2026-group.jpg",
      "/images/evidence/kmoonshot-smr-2026-hannara.jpg",
      "/images/evidence/kmoonshot-smr-2026-hannara-engine.jpg",
      "/images/evidence/kmoonshot-smr-2026-shiphandling-sim.jpg",
    ],
  },
  {
    id: "south-sea-kcg-appreciation-2026-11",
    date: "2026.11.30",
    title: "Certificate of Appreciation from the Commissioner General of the Korea Coast Guard",
    excerpt:
      "At an extraordinary meeting of the South Sea Regional Coast Guard Policy Advisory Committee, I received a certificate of appreciation from the Commissioner General of the Korea Coast Guard. Receiving it among the advisory committee I have served on since 2018 made it all the more meaningful.",
    location: "South Sea Regional Coast Guard Policy Advisory Committee",
    body: [
      "On Monday, November 30, I received a certificate of appreciation from the Commissioner General of the Korea Coast Guard at the 2026 extraordinary meeting of the South Sea Regional Coast Guard Policy Advisory Committee, held under the theme of future policy development, communication and unity for the Korea Coast Guard. Having served as a policy advisor to the South Sea Regional Coast Guard since 2018, I was especially moved to receive it in the very forum where I have supported the Coast Guard's policy and field work.",
      "Advisors from many fields came together at the meeting to share views on the Coast Guard's future policies and direction, and to spend time in open communication and fellowship.",
      "Working with the Coast Guard, who keep our seas safe, is a great source of fulfillment for me. Coming right after last week's Best VTS Operator Competition, it was a week that reminded me once again how deep my ties with the Coast Guard run. My sincere thanks to the Commissioner General for this honor and to the South Sea Regional Coast Guard staff who arranged the occasion; I will repay it by continuing to offer advice that helps those in the field.",
    ],
    images: [
      "/images/evidence/south-sea-kcg-appreciation-2026-award.jpg",
      "/images/evidence/south-sea-kcg-appreciation-2026-group.jpg",
    ],
  },
  {
    id: "best-vts-operator-contest-judge-2026-11",
    date: "2026.11.26",
    title: "Judging the 2026 Best VTS Operator Competition",
    excerpt:
      "As last year, I served as a judge at the Korea Coast Guard's 2026 Best VTS Operator Competition. I was struck by the outstanding skill of the nine operators who reached the final through two preliminary rounds, and I congratulate every finalist, above all the winner from Mokpo VTS.",
    location: "Korea Coast Guard Academy (Yeosu)",
    body: [
      "As I did last year, I took part as a judge in the 2026 Best VTS Operator Competition, hosted by the Korea Coast Guard at the Korea Coast Guard Academy in Yeosu. Nine operators reached the final after two preliminary rounds. Simply standing on that final stage is already a remarkable achievement.",
      "The final presented one complex, demanding traffic situation after another, and the operators worked through each of them calmly and precisely. Even from the judges' seat, I could not help thinking, \"This is truly impressive.\" It was deeply reassuring to see that the safety of our seas rests in hands like theirs.",
      "The title of Best VTS Operator went to an operator from Mokpo Regional VTS. Because the winner is promoted by one rank, it is an award of real weight. My heartfelt congratulations. And the same applause goes to all nine finalists. Every one of you is a pride of our VTS operators.",
      "Many VTS center directors from across the regions and numerous other guests came to watch to the very end and to offer their congratulations. The 27 new VTS operators who had just finished five weeks of training at our institute last week also stayed for the whole event. I am sure that watching their seniors compete was a valuable lesson and a meaningful experience they will long remember. It was a real joy to see those trainees again after our five weeks together.",
      "It feels like only yesterday that I first proposed holding a competition like this, ten years ago, and now it has become an established event. Time truly flies.",
      "I am genuinely happy and grateful to teach alongside people like these and to share in an occasion like this. My sincere thanks to the Korea Coast Guard and the Coast Guard Academy staff who prepared the event, and once again, my warmest congratulations to the nine finalists and the award winners.",
    ],
    images: [
      "/images/evidence/best-vts-operator-contest-2026-judge.jpg",
      "/images/evidence/best-vts-operator-contest-2026-all.jpg",
      "/images/evidence/best-vts-operator-contest-2026-hall.jpg",
      "/images/evidence/best-vts-operator-contest-2026-group.jpg",
    ],
  },
  {
    id: "komsa-maritime-content-contest-judge-2026-11",
    date: "2026.11.20",
    title: "2026 Maritime Safety Content Contest Judging",
    excerpt:
      "I served as a judge for the 2026 Maritime Safety Content Contest, held jointly by the Ministry of Oceans and Fisheries, the Korea Coast Guard and the Korea Maritime Transportation Safety Authority (KOMSA). The children's drawings and short-form videos stood out.",
    location: "Seoul",
    body: [
      "Today in Seoul I served as a judge for the 2026 Maritime Safety Content Contest. Held jointly by the Ministry of Oceans and Fisheries, the Korea Coast Guard and the Korea Maritime Transportation Safety Authority (KOMSA), this nationwide contest gathers works that explain essential safety at sea, such as wearing life jackets, never sailing under the influence, safe fishing and fire prevention, in terms everyone can relate to. It was a cold day, but the works we reviewed were warm-hearted and excellent.",
      "This year the contest grew to five categories: alongside drawings (for primary-school children and younger), AI design and AI short-form video, it added emoji and a \"maritime traffic safety radio\" category. Entries were accepted from 24 August to 22 October, and 41 prizes will be awarded, including the Minister of Oceans and Fisheries Award, the Commissioner General of the Korea Coast Guard Award and the KOMSA Chairperson's Award (total prize money KRW 22.2 million). Results are due at the end of November.",
      "The drawings and short-form videos made by children were especially outstanding. Their view of the sea and of safety was honest and inventive, and many short videos carried a clear safety message in just a few seconds. This year's (2026) winners will be announced officially at the end of November, and I will introduce them then.",
      "For reference, the following are not this year's winners but last year's (2025) grand-prize works: a primary-school pupil's drawing that turned a toy pirate roulette into a \"safety rules roulette\", an AI poster that packaged life-saving gear like everyday medicine, and a short video that teaches the pre-departure checklist as a catchy song. Year after year, the public's ideas become valuable material for maritime safety education.",
      "I am writing this on a late-night train home. My sincere thanks to every participant for their wonderful work, to the KOMSA staff who prepared the contest and supported the judging, and to my fellow judges.",
    ],
    articles: [
      {
        outlet: "Haesa News",
        date: "2026.08.24",
        title: "MOF and Coast Guard launch Maritime Safety Content Contest in five categories incl. AI short-form and emoji (in Korean)",
        summary: "Announcement of the 2026 contest (24 Aug–22 Oct), run by MOF, the Coast Guard and KOMSA, with new emoji and maritime traffic safety radio categories.",
        href: "http://www.haesanews.com/news/articleView.html?idxno=150384",
        tag: "This year (2026): contest opens",
        image: "/images/news/2026-maritime-safety-content-contest-poster.jpg",
      },
      {
        outlet: "KOMSA",
        date: "2025 contest",
        title: "[Last year] 2025 Maritime Safety Content Contest — collection of winning works (in Korean)",
        summary: "※ Not this year's (2026) winners. Official collection of the 30 winning works from last year's 2025 contest (published Feb 2026). This year's winners are due at the end of November.",
        href: "https://www.komsa.or.kr/prog/contestWinner/edu/sub03_05/list.do",
        tag: "Last year (2025) winners · not 2026",
        past: true,
        image: "/images/news/2025-maritime-safety-content-contest-winners-cover.jpg",
      },
    ],
  },
  {
    id: "busan-vts-trainees-visit-2026-11",
    date: "2026.11.17",
    title: "Visiting Busan Port VTS Center with Our New VTS Operator Trainees",
    excerpt:
      "With our new VTS operator trainees, I visited the Busan Port Vessel Traffic Service Center, where the center director showed us the real work of the control room.",
    location: "Busan Port VTS Center",
    body: [
      "I visited the Busan Port Vessel Traffic Service Center (Busan VTS) together with our new VTS operator trainees. I wanted them to see and feel for themselves how the work they learn in the classroom is carried out in the field.",
      "The center director personally briefed us on the center's role and the traffic situation of Busan Port, and in the control room the trainees watched up close as experienced operators monitored the flow of ships through Korea's busiest port and kept it safe. In their eyes I could see both the excitement and the sense of responsibility of people who will soon be sitting in those very seats.",
      "My deep thanks to the center director and the VTS operators of Busan Port for making time in their busy schedule and welcoming us so warmly. I look forward to seeing these trainees grow into dependable operators who keep our seas safe.",
    ],
    images: [
      "/images/evidence/busan-vts-visit-2026-building.jpg",
      "/images/evidence/busan-vts-visit-2026-entrance-group.jpg",
      "/images/evidence/busan-vts-visit-2026-control-room.jpg",
      "/images/evidence/busan-vts-visit-2026-briefing.jpg",
      "/images/evidence/busan-vts-visit-2026-observation.jpg",
      "/images/evidence/busan-vts-visit-2026-lecture-room.jpg",
    ],
  },
  {
    id: "maritime-mobility-safety-expo-2026-10",
    date: "2026.10.26",
    title: "Attending the Opening of the 2026 Korea Maritime Mobility & Safety Expo",
    excerpt:
      "I attended the opening ceremony of the 9th Korea Maritime Mobility & Safety Expo at BPEX in Busan as President of the Korea Maritime Safety Promotion Association, an organization under the Ministry of Oceans and Fisheries.",
    location: "Busan Port International Exhibition & Convention Center (BPEX)",
    body: [
      "On October 26, I attended the opening ceremony of the 2026 Korea Maritime Mobility & Safety Expo at the Busan Port International Exhibition & Convention Center (BPEX), as President of the Korea Maritime Safety Promotion Association, an organization under the Ministry of Oceans and Fisheries. Now in its ninth edition, the expo is co-hosted by Busan Metropolitan City and the Ministry of Oceans and Fisheries and runs for three days through the 28th, alongside the 2026 World Maritime Day celebrations and Korea Maritime Week.",
      "The ceremony brought together many leaders of the maritime community, including the President of the Korea Maritime Safety Tribunal, Busan Economic Vice Mayor Oh Seok-geun, the President of Korea Maritime & Ocean University and the President of Mokpo National Maritime University. After the ribbon cutting, I toured the exhibition with the other guests to see the technologies of the participating companies and institutions.",
      "The exhibition was organized into four halls: autonomous and unmanned mobility, eco-friendly mobility and carbon neutrality, advanced maritime safety and AI disaster response, and a B2B business hall. On show were autonomous ships, surface drones, hydrogen-powered vessels and marine fuel cells, maritime cybersecurity and AI-based ocean observation. The Korea Institute of Maritime and Fisheries Technology also ran a booth featuring its ship-handling simulator.",
      "Forty of our trainees from 16 countries, currently taking part in the Global Onboard Training Programme (GOBT) at the Korea Institute of Maritime and Fisheries Technology, also joined the opening. It made me very proud to see these young seafarers from around the world experiencing Korea's advanced maritime technology first-hand and posing happily for group photos.",
      "Best of all was meeting my old friend Choi Bu-hong, President of Mokpo National Maritime University. We took a photo together and talked about continuing to join forces for the safety of our seas and for training the next generation of maritime professionals.",
    ],
    links: [
      {
        label:
          "Haesa News: 2026 Korea Maritime Mobility & Safety Expo opens in Busan (in Korean)",
        href: "http://www.haesanews.com/news/articleView.html?idxno=152131",
      },
    ],
    images: [
      "/images/evidence/expo-2026-signboard.jpg",
      "/images/evidence/expo-2026-ribbon-cutting.jpg",
      "/images/evidence/expo-2026-dignitaries.jpg",
      "/images/evidence/expo-2026-gobt-students.jpg",
      "/images/evidence/expo-2026-with-president-choi.jpg",
      "/images/evidence/expo-2026-booth-tour.jpg",
      "/images/evidence/expo-2026-kimft-booth.jpg",
    ],
    video: {
      src: "/videos/evidence/expo-2026-opening.mp4",
      poster: "/images/evidence/expo-2026-opening-poster.jpg",
    },
  },
  {
    id: "ocean-bridge-ep03-green-ships-2026-10",
    date: "2026.10.22",
    title: "Ocean Bridge EP.03, Green Ships: Quo Vadis? The Unknown Future of Green Shipping",
    excerpt:
      "Prompted by the one-year delay of the IMO carbon rules everyone thought were settled, the third Ocean Bridge video looks at the uncertainty facing a ship that must sail for 25 years — and why that wave reaches not only shipping but all of us.",
    body: [
      "\"Quo vadis, Domine?\" — the old question of someone who has lost their way is now being asked by the whole shipping industry. A ship costs hundreds of millions of dollars and, once bought, sails for 25 years. Yet no one knows when the carbon rules it must follow over those 25 years will change. The third video on my YouTube channel Ocean Bridge is about this uncertainty and the big wave it brings.",
      "Ships emit about 3% of the world's greenhouse gases (2.89% in the Fourth IMO GHG Study) — as much as a mid-sized country. Under the 2015 Paris Agreement this share was left to the International Maritime Organization (IMO), which set a goal of halving emissions by 2050 in 2018 and raised it to net zero around 2050 in 2023. The rule meant to enforce this is the Net-Zero Framework — in plain words, a carbon report card for every ship. Each year the cleanness of its fuel is scored, the pass line rises every year, ships that fall short pay, and ships that do better can sell their surplus.",
      "In April 2025 the draft rules were approved in London by 63 votes to 16, and everyone believed the matter was essentially settled. Then the US government changed, and Washington opposed the rules as a \"global carbon tax\" that would shift costs onto American consumers and industry. At the extraordinary session in October, a proposal to postpone for one year passed 57 to 49. The video does not cast any side as the villain: opponents say forcing expensive fuels raises freight rates and prices; supporters say a patchwork of national rules would cost even more; and Europe has its own calculations. International rules ultimately stand on each country's politics — so even what is 'final' can be shaken. That is the first uncertainty.",
      "The vote reopens in London on 4 December. Two thirds of member states must agree, and four roads lie ahead: the strongest proposal from Pacific island states whose land could disappear under rising seas, the current rules, a proposal to put no price on carbon, and compromise proposals in between. Even if adopted, the rules stop if states holding half the world's fleet object within ten months, and they would apply from 2028 at the earliest. Whichever road is taken, freight costs will rise.",
      "The second wave is that the cost reaches all of us. In Korea, 99.7% of export and import cargo moves by sea, and almost all crude oil and gas arrives by ship. Measured by its share of GDP shipping looks small, but it is really the economy's blood vessels — we remember dozens of Korean ships stranded around the world when Hanjin Shipping collapsed. As the rules wobble, eight of ten Korean shipping companies are holding off on new ship orders (KOBC survey). In the IMO-commissioned comprehensive impact assessment (UNCTAD, model estimate), the same rules hit Korea's economy about twice as hard as the world average and Japan. The same wave rises higher on our side.",
      "So the video ends with three points. First, we must know: a nation that lives by the sea must not become 'sea-blind'. Second, we must expect uncertainty: rather than betting everything on one answer, ships and plans should be able to survive whichever way things go. Third, we must prepare together. The Korean government is already doing a great deal — a green-ship transition plan, expanded finance for small and mid-sized shipping companies, regulatory consulting, a public-private council and national research on new fuels. On that foundation, government, shipowners, shipyards and research institutes need to strengthen their shared judgment, and we must start training seafarers who can handle new fuels now. We cannot stop the wave, but a ship that knows it is coming and prepares together can ride over it — and all of us are aboard that ship.",
    ],
    links: [
      {
        label: "▶ YouTube: Ocean Bridge EP.03, Green Ships (released 22 Oct 2026, Korean)",
        href: "https://youtu.be/he01e93wC7o",
      },
      {
        label: "IMO: Net-zero regulations approved (MEPC 83, April 2025)",
        href: "https://www.imo.org/en/mediacentre/pressbriefings/pages/imo-approves-netzero-regulations.aspx",
      },
      {
        label: "CIMAC: Extraordinary MEPC session postpones adoption by one year (57–49, Oct 2025)",
        href: "https://www.cimac.com/news-press/news/extraordinary-imo-mepc-meeting-fails-to-adopt-net-zero-framework.html",
      },
      {
        label: "IMO: Net-zero shipping talks to resume in 2026",
        href: "https://www.imo.org/en/mediacentre/pressbriefings/pages/imo-net-zero-shipping-talks-to-resume-in-2026.aspx",
      },
      {
        label: "IMO: FAQs on the IMO Net-Zero Framework",
        href: "https://www.imo.org/en/mediacentre/hottopics/pages/faqs-the-imo-net-zero-framework.aspx",
      },
      {
        label: "Fourth IMO GHG Study 2020: shipping ≈ 2.89% of global emissions",
        href: "https://www.imo.org/en/ourwork/environment/pages/fourth-imo-greenhouse-gas-study-2020.aspx",
      },
      {
        label: "DNV: Regulatory uncertainty demands fleet strategies built for multiple futures (2026)",
        href: "https://www.dnv.com/news/2026/DNV-Regulatory-uncertainty-demands-fleet-strategies-built-for-multiple-futures/",
      },
    ],
    images: [
      "/images/evidence/ocean-bridge-ep03-carbon-report-card.jpg",
      "/images/evidence/ocean-bridge-ep03-four-roads-dec4.jpg",
      "/images/evidence/ocean-bridge-ep03-korea-2x-wave.jpg",
    ],
  },
  {
    id: "ocean-bridge-ep02-hormuz-2026-10",
    date: "2026.10.19",
    title: "Ocean Bridge EP.02, Hormuz: It Was No Accident That We Could Buy Cheap and Sell Freely",
    excerpt:
      "Taking the closure of the Strait of Hormuz as a starting point, the second Ocean Bridge video asks who built and guarded the free sea lanes we take for granted — and who must now pay for them.",
    body: [
      "Since the United States and Israel struck Iran on 28 February 2026, the Strait of Hormuz has been effectively closed for more than seven months. Twelve ships were attacked last week alone, and oil has climbed to $110 a barrel. The news says the strait is closed because the US and Iran are fighting. That is true, but seen only that way we miss something more important. In the second video on my YouTube channel Ocean Bridge, I used this crisis to look at what the sea lanes we take for granted have actually been standing on.",
      "The largest container ships, 400 m long and carrying 24,000 containers, are longer than Seoul's 63 Building laid on its side. One such ship costs hundreds of millions of dollars, and the ports that receive them cost billions. That ship size classes are named after canals and straits — Panamax, Suezmax, Malaccamax — shows that ships were designed from the start on the belief that these routes would always be open. That belief rests on three promises: the container standard adopted after 1956, the safety and navigation rules of the International Maritime Organization (such as SOLAS), and the UN Convention on the Law of the Sea (UNCLOS), under which transit passage through international straits shall not be suspended (Art. 44) and no charge may be levied merely for passage (Art. 26).",
      "But the sea was not always like this. Denmark charged tolls on ships entering the Baltic for 428 years, from 1429 to 1857, and in the 16th-century Indian Ocean a ship without a Portuguese pass could be seized. Against this, the Dutch jurist Grotius argued in Mare Liberum (1609) that the sea belongs to no one. The line between navy and pirate was blurred, too: Francis Drake, who plundered Spanish treasure ships, was knighted by Elizabeth I in 1581, and privateering — state-licensed private warships — was only formally abolished by the Declaration of Paris in 1856.",
      "In the 19th century the Royal Navy, and after two world wars the U.S. Navy, guarded the freedom of the seas. George Friedman (The Next 100 Years) finds the basis of American power in a navy that controls all the world's oceans; Niall Ferguson (Colossus) sees the US taking over Britain's role of underpinning free trade; Robert Kagan (The World America Made) argues that because the U.S. Navy acted as the policeman of the seas, great-power wars became rarer and a free market economy could survive. Rules can be agreed, but what actually stops rule-breakers is not the text of an agreement but power. Interestingly, the US, which led this order, never joined UNCLOS yet upheld its navigation rules with warships, while Iran signed but never ratified it.",
      "Piracy is not a thing of the past. Attacks off Somalia reached 217 in 2009 and 237 in 2011; in January 2011 the Korean Navy's Cheonghae Unit rescued all 21 crew of the hijacked Samho Jewelry in Operation Dawn of Gulf of Aden. When a 47-nation coalition and national navies actually put warships to sea, Somali pirate attacks fell to 15 in 2013. Conversely, after the Asian financial crisis, piracy in the Strait of Malacca jumped from 2 incidents in 1999 to 75 the following year. When economies collapse and order weakens, the sea becomes dangerous again.",
      "Hormuz shows this most vividly. Normally about 20 million barrels a day — about a fifth of world oil consumption — pass through the strait (U.S. EIA). During the Iran–Iraq War in the 1980s, about 546 ships were damaged and about 430 seafarers were killed. What reopened these waters was Operation Earnest Will in 1987, in which Kuwaiti tankers were reflagged under the Stars and Stripes and escorted by the U.S. Navy. In The Jungle Grows Back, Kagan compares the liberal order to a garden that someone must tend constantly; let go, and the jungle grows back. What we are seeing in Hormuz now is the jungle returning.",
      "This is not only about Hormuz. The Strait of Malacca, which carries 29% of seaborne oil, is only 2.7 km wide at its narrowest. In the Taiwan Strait, through which nearly half the world's container ships passed in 2022, live-fire zones are declared whenever China's military holds large exercises. During the 2022 Russia–Ukraine war, Türkiye invoked the 1936 Montreux Convention to close the straits to warships of belligerent states, and the Northern Sea Route covered in EP.01 already requires Russian permission.",
      "Korea moves 99.7% of its export and import cargo by sea. Our ability to import raw materials cheaply and sell what we make freely — our rapid growth itself — stood on these seas. But this order has a cost. In Bitcoin and the Geopolitics of the Dollar, Professor Oh Tae-min asks who pays the cost of maintaining the dollar-centred trade and financial order. According to Congressional Budget Office projections, in 2024 the U.S. government's interest payments on its debt exceeded defence spending for the first time, and since the shale revolution the US depends on Persian Gulf crude for only about 2% of its oil consumption. Ian Bremmer calls this a \"G-Zero\" world: many countries can break the game, but none will take responsibility for leading it.",
      "So we must prepare: diversify where we import oil and gas from, enlarge our reserves, build the maritime security capability to protect our own ships, deepen ties with the countries along the straits, and prepare alternative routes such as the Northern Sea Route in advance. What the Hormuz crisis has sent us is not war news but a bill — a bill saying that the cost of the sea lanes someone else used to pay for us, we must now share. The next video looks at green ships and the future of shipping.",
    ],
    links: [
      {
        label: "▶ YouTube video: Ocean Bridge EP.02, Hormuz (released 19 Oct 2026, in Korean)",
        href: "https://youtu.be/I1Uf8CMn5H4",
      },
      {
        label: "U.S. EIA: about 20 million barrels a day through the Strait of Hormuz, about 20% of world oil consumption (16 Jun 2025)",
        href: "https://www.eia.gov/todayinenergy/detail.php?id=65504",
      },
      {
        label: "U.S. EIA: World oil transit chokepoints — the Strait of Malacca carries 29% of seaborne oil",
        href: "https://www.eia.gov/international/content/analysis/special_topics/world_oil_transit_chokepoints",
      },
      {
        label: "UNCLOS Part III (Straits used for international navigation) — Art. 38 transit passage, Art. 44 no suspension",
        href: "https://www.un.org/depts/los/convention_agreements/texts/unclos/part3.htm",
      },
      {
        label: "Lloyd's List: the 1980s Tanker War — about 546 ships damaged, about 430 seafarers killed (15 May 2019)",
        href: "https://lloydslist.com/LL1127507/Time-to-step-back-from-Tanker-War-Two",
      },
      {
        label: "CRFB: U.S. net interest costs overtake defense spending in 2024 — based on CBO projections",
        href: "https://www.crfb.org/blogs/interest-costs-will-leapfrog-medicare-and-defense-year",
      },
      {
        label: "Al Jazeera: US and Iran both claim control of the Strait of Hormuz amid attacks on vessels (17 Oct 2026)",
        href: "https://aljazeera.com/news-analysis/2026/10/17/us-and-iran-both-claim-control-of-strait-of-hormuz-amid-attacks-on-vessels",
      },
    ],
    images: [
      "/images/evidence/ocean-bridge-ep02-megaship-vs-63building.jpg",
      "/images/evidence/ocean-bridge-ep02-unclos-article44.jpg",
      "/images/evidence/ocean-bridge-ep02-earnest-will-1987.jpg",
    ],
  },
  {
    id: "ocean-bridge-ep01-arctic-route-2026-10",
    date: "2026.10.17",
    title: "Ocean Bridge EP.01, the Northern Sea Route: Four Hard Problems and Busan's Opportunity",
    excerpt:
      "Starting from my memories of Murmansk 15 years ago, the first video on my YouTube channel Ocean Bridge explains the four reasons the Northern Sea Route has not yet truly opened, and the role of Busan at the end of that route.",
    body: [
      "The first video on my YouTube channel Ocean Bridge is about the Northern Sea Route (NSR). Crossing the Arctic could cut the distance to Europe by nearly 30% and avoid crises at the Suez Canal and the Strait of Hormuz. When we drew the Rotterdam–Busan voyage on a globe for the video, the Suez–Singapore route came to about 20,000 km (about 32 days at an average 14 knots), while the NSR came to about 13,700 km (about 22 days), roughly ten days shorter. Russia's government has said companies plan to ship about $1.1 trillion worth of cargo along the NSR over the next 12 years (TASS, June 2024, Minister Alexey Chekunkov); the video makes clear that this is a Russian government estimate.",
      "Whenever I hear this story, I think first of my trip to Russia in February 2012, 15 years ago. To test the route's potential on the ground, I held repeated meetings with Russian maritime authorities in Moscow, studied the charts with polar experts in St Petersburg, and attended the international conference \"Transit Navigation on the Northern Sea Route\" in Murmansk, the ice-free port at 68°N and home port of Russia's nuclear icebreakers. The thrill of standing in front of the nuclear icebreaker Yamal is still vivid.",
      "But the heart of the video is not a rosy forecast. It is the four problems that explain why the NSR has not yet truly opened. First, a ship's \"winter coat.\" Most of the world's merchant ships wear \"summer clothes,\" built for warm seas. Sailing through ice requires purpose-built ice-class ships that cost hundreds of millions of dollars each, yet the ice-free season lasts only three or four months a year. Without steady cargo all year round, the costs outweigh the benefits.",
      "Second, the dilemma of beam and depth. Large container ships are 50–60 m wide, but the Russian nuclear icebreakers that clear the way are only about 30–34 m wide — like a 6 m bus following a 3 m snowplough. And at key bottlenecks such as the Sannikov Strait the water is less than 13 m deep, so a fully loaded large ship would touch the bottom.",
      "Third, geopolitical risk — an \"Arctic Hormuz.\" Most of the route runs through Russia's territorial sea and exclusive economic zone, so icebreaker fees or a single diplomatic dispute can close the whole route. Fourth, environmental regulation. In an Arctic Ocean with no rescue bases or repair docks, an oil spill would be irreversible. Through an amendment to MARPOL, the IMO has banned the use and carriage of heavy fuel oil in Arctic waters since July 2024 (with waivers for some ships until 2029).",
      "Yet the NSR is not a pie in the sky to give up on. Some 500 years ago, when the Ottoman Empire cut the overland spice routes, Europeans took to the sea. Vasco da Gama's fleet paid a heavy price in storms and scurvy rounding the Cape of Good Hope, but humanity built sturdier ships, improved navigation and opened the Age of Discovery. We need to know the limits clearly not in order to give up, but in order to prepare properly.",
      "Suez and Hormuz close when the Middle East flares up, and the Panama Canal runs dry in droughts (transit restrictions in 2023–24). Having an alternative sea route ready is a matter of national survival. The video proposes starting with time-insensitive energy and bulk cargo such as natural gas and raw materials, designing efficient ships optimised for polar conditions, training polar-qualified seafarers, and leading in safety monitoring systems that combine satellites and artificial intelligence.",
      "In the end, the success of the Arctic sea route depends not on the Arctic Ocean but on the Port of Busan at the end of it. Busan handled a record 24.88 million TEU of containers in 2025, of which 14.10 million TEU (about 57%) was transshipment (Busan Port Authority). The Panstar Acro (2,758 TEU), which left Busan on 22 August 2026, passed the Vilkitsky Strait on 5 September, reached Felixstowe, UK on 12 September and returned to Busan on 11 October after 50 days — the first Arctic round trip by a Korean container ship. The government aims to open a regular service by 2030 and reach economies of scale by 2035, and Busan's city government has adopted the slogan \"Busan will be the first to open the door to the Arctic shipping era!\"",
      "Only those who see the problem clearly and accept its limits can build the technology and strategy to overcome them. The next video, \"Hormuz Was Always Blocked,\" looks at the hidden history and geopolitics of global shipping as sustained by U.S. naval power.",
    ],
    links: [
      {
        label: "▶ YouTube video: Ocean Bridge EP.01, the Northern Sea Route (released 17 Oct 2026, in Korean)",
        href: "https://youtu.be/Sj3aEhzzbbQ",
      },
      {
        label:
          "TASS: Companies plan to transport cargo worth $1.1 trillion along Northern Sea Route — minister (June 10, 2024)",
        href: "https://tass.com/economy/1801781",
      },
      {
        label:
          "Busan Port hits a record 24.88 million TEU in 2025, 57% transshipment (Busan Port Authority, via Herald Corp., in Korean)",
        href: "https://www.heraldk.com/article/2026020121335214380",
      },
      {
        label:
          "MTN: First Korean container ship completes an Arctic round trip, back in Busan after 50 days (Oct 11, 2026, in Korean)",
        href: "https://news.mtn.co.kr/news-detail/2026101109545880460",
      },
      {
        label:
          "SBS Biz: Regular route by 2030, economies of scale by 2035 (Oct 13, 2026, in Korean)",
        href: "https://biz.sbs.co.kr/amp/article/20000339738",
      },
      {
        label:
          "Busan Metropolitan City: \"Busan will be the first to open the door to the Arctic shipping era!\" (Jan 2026, via NewsSeoul, in Korean)",
        href: "https://newsseoul.co.kr/news/view/1065589233189086",
      },
    ],
    images: [
      "/images/evidence/murmansk-icebreaker-drydock-2012.jpg",
      "/images/evidence/murmansk-nuclear-icebreaker-yamal-2012.jpg",
      "/images/evidence/murmansk-nsr-transit-conference-2012.jpg",
    ],
  },
  {
    id: "maritime-ax-seminar-2026-09",
    date: "2026.09.09",
    title: "Attending the Seminar on AI-Driven Digital and Carbon-Neutral Transformation in Maritime Affairs and Fisheries",
    excerpt:
      "At the Maritime AX Seminar in Busan, I joined Professor Jung Gu-min of Kookmin University, President of the Korean Society of Mobility, and Upstage CEO Sung Kim to discuss AI transformation in the maritime and fisheries sector.",
    location: "Busan",
    body: [
      "On September 9, I attended the \"Seminar on AI-Based Digital and Carbon-Neutral Transformation and Work-Innovation Strategy for Maritime Affairs and Fisheries\" (Maritime AX Seminar) in Busan. It was co-hosted by the Korean Society of Mobility, the Korea Maritime Institute (KMI) and Upstage, and supported by KRISO, KOMERI, the Korean Register (KR), the Korea Maritime Transportation Safety Authority (KOMSA), the Marine Pollution Response Research Institute, Pusan National University and Pukyong National University, as part of the project on expanding green shipping corridors and developing a Korean model.",
      "The meeting carried extra weight thanks to the presence of Professor Jung Gu-min of Kookmin University, President of the Korean Society of Mobility, and Sung Kim, CEO of Upstage, one of Korea's flagship AI companies. Experts from Ulsan Port Authority, KOMERI, the Marine Pollution Response Research Institute and other institutions also took part.",
      "The session introduced how LLMs and AI can turn large volumes of regulations, approved drawings and test reports into structured assets, and cross-check multiple documents accurately, supporting the digital transformation of maritime administration and the decisions of practitioners. It was a meaningful time to think together about how AI can be put to practical use in maritime safety and education, and how that can lead to new R&D projects.",
      "Later, at the Presidential Council on National AI Strategy's October 1 seminar on the debate over slowing AI development, Upstage CEO Sung Kim stressed that to counter external threats Korea needs its own sovereign AI, an AI \"on our side.\"",
    ],
    links: [
      {
        label:
          "Presidential Council on National AI Strategy video: \"To Stop the Terminator, We Need a Terminator on Our Side\" (CEO Sung Kim, in Korean)",
        href: "https://www.youtube.com/watch?v=eEBVYAL63Pc",
      },
    ],
    images: [
      "/images/evidence/maritime-ax-seminar-group-2026.jpg",
      "/images/evidence/maritime-ax-seminar-presentation-2026.jpg",
      "/images/evidence/maritime-ax-seminar-discussion-2026.jpg",
    ],
  },
  {
    id: "skandi-connector-2026-08",
    date: "2026.08.25",
    title: "Aboard the Ship Where My Former Student, Captain Lee, Serves",
    excerpt:
      "Aboard the Skandi Connector, a Norwegian-built DP vessel, I met my former student, now Captain Lee.",
    body: [
      "Today I visited a ship where one of my former students, Captain Lee, now serves as captain — the Skandi Connector, a Norwegian-built DP (Dynamic Positioning) vessel that lays the massive submarine cable networks connecting Korea's offshore wind farms.",
      "The living quarters and onboard environment were excellent, security was tightly managed, and the crew welcomed me warmly. But more than anything, what made me happiest was simply seeing a student I have long cared for, Captain Lee, now serving as the ship's captain. Watching how far he has come was one of the happiest moments I've had in a long time.",
    ],
    images: ["/images/evidence/skandi-connector-bridge-2026.jpg"],
  },
  {
    id: "kcg-best-vts-operator-competition-2025-11",
    date: "2025.11.20",
    title: "Serving as a Judge at the 2025 Best VTS Operator Competition",
    excerpt:
      "I served as a judge at the Korea Coast Guard's 2025 Best Vessel Traffic Service Operator Competition, held at the Korea Coast Guard Academy.",
    location: "Korea Coast Guard Academy",
    body: [
      "On November 20, 2025, I served as a judge at the 2025 Best Vessel Traffic Service (VTS) Operator Competition, hosted by the Korea Coast Guard and held at the Korea Coast Guard Academy.",
      "The participating operators competed in an environment just like a real VTS centre, responding to given scenarios on traffic displays showing a port's berths, anchorages and fairways. Watching them concentrate on guiding every single vessel on the screen safely, I was reminded once again of the expertise and sense of responsibility of the VTS operators who keep our waters safe.",
      "As someone who has spent many years in VTS education and research, it meant a great deal to be part of an occasion where front-line operators could test their skills and grow together. My sincere congratulations to the award-winning operators.",
    ],
    images: [
      "/images/evidence/kcg-vts-competition-group-2025-01.jpg",
      "/images/evidence/kcg-vts-competition-group-2025-02.jpg",
      "/images/evidence/kcg-vts-competition-judge-seat-2025.jpg",
    ],
  },
];
