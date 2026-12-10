import type { AffiliationEntry, ExperienceEntry } from "../en/experience";

export const experience: ExperienceEntry[] = [
  {
    period: "2024.07 - 2025.06",
    role: "客員研究員",
    org: "ミズーリ大学（MU・米国）",
  },
  {
    period: "2020.09 - 2022.12",
    role: "教育本部長",
    org: "韓国海洋水産研修院",
  },
  {
    period: "2014.08 - 2015.12",
    role: "企画調整室長",
    org: "韓国海洋水産研修院",
  },
  {
    period: "2013.02 - 2014.07",
    role: "新成長教育処長 · 海洋プラント人材開発センター長",
    org: "韓国海洋水産研修院",
  },
  {
    period: "2010.01 - 2013.01",
    role: "教育開発チーム長 · 養成教育チーム長（現オーシャン・ポリテックチーム）",
    org: "韓国海洋水産研修院",
  },
  {
    period: "2006.01 - 2009.01",
    role: "戦略企画チーム長 · 企画革新チーム長",
    org: "韓国海洋水産研修院",
    detail:
      "韓国海洋水産研修院本院を釜山南区から影島区へ移転・新築する事業を企画し、主導的に推進した。",
    images: ["/images/evidence/kimft-opening-2011.jpg"],
  },
  {
    period: "2001.06 - 現在",
    role: "教授",
    org: "韓国海洋水産研修院",
    detail:
      "2001年より旅客船教育課程、2005年より船舶交通管制士（VTS）国際資格認証教育課程の責任教授を務めている。",
  },
  {
    period: "1994.03 - 2001.05",
    role: "航海士 · 船主監督官",
    org: "韓進海運",
    detail: "韓国初のLNG運搬船を受け取った。",
  },
];

export const education = [
  {
    period: "2004 - 2018",
    degree: "工学博士、海事安全環境",
    school: "韓国海洋大学校",
  },
  {
    period: "2002 - 2004",
    degree: "工学修士、海事安全環境",
    school: "韓国海洋大学校",
  },
  {
    period: "1990 - 1994",
    degree: "工学士、海事輸送科学",
    school: "韓国海洋大学校",
  },
];

export const currentAffiliations: AffiliationEntry[] = [
  {
    role: "代表",
    org: "（社）韓国海洋安全振興協会",
    period: "2023.12 - 現在",
  },
  {
    role: "副会長",
    org: "韓国航海港湾学会",
    period: "2026.01 - 現在",
  },
  {
    role: "顧問・委員、IMO専門家委員会",
    org: "海洋水産部 海事安全政策課",
    period: "2023.12 - 現在",
  },
  {
    role: "委員、規制革新委員会",
    org: "海洋水産部（海運海事港湾分科）",
    period: "2021.03 - 現在",
  },
  {
    role: "教育政策分科委員長 · 編集委員",
    org: "海洋環境安全学会",
    period: "2021.06 - 現在",
  },
  {
    role: "評価委員",
    org: "産業技術革新評価団、産業通商資源部",
    period: "2017 - 現在",
  },
  {
    role: "政策諮問委員",
    org: "南海地方海洋警察庁",
    period: "2018.03 - 現在",
  },
  {
    role: "委員",
    org: "釜山広域市海洋教育協議会",
    period: "2022.03 - 現在",
  },
  {
    role: "委員",
    org: "海洋水産安全教育諮問団、海洋水産部",
    period: "2022.12 - 現在",
    images: [
      "/images/evidence/mof-advisory-appointment-2022-01.jpg",
      "/images/evidence/mof-advisory-appointment-2022-02.jpg",
    ],
  },
  {
    role: "評価委員、IRIS 部門横断国家研究開発課題",
    org: "国家科学技術知識情報サービス",
    period: "2024 - 現在",
  },
  {
    role: "委員、北極航路運航人材養成船舶操縦シミュレーター導入事業",
    org: "海洋水産部",
    period: "2025.10 - 現在",
  },
];

export const passengerTraining: import("../en/experience").PassengerTrainingBlock = {
  kicker: "2001 – 現在 · 旅客船教育課程 責任教授",
  title: "韓国海洋水産研修院 旅客船教育 訓練装備",
  body:
    "2001年から責任教授として担当している旅客船教育課程で、受講生が体で身につける訓練装備です。カードを押すと装備ごとの写真と映像が見られます。",
  groups: [
    {
      title: "海上脱出装置(MES) 垂直シュート",
      desc: "水槽の上の垂直シュートで下の救命いかだまで実際に降ります。",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-liferaft.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-entrance.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-sign.jpg" },
      ],
    },
    {
      title: "海上脱出装置(MES) 傾斜スライド",
      desc: "傾斜スライドで膨張式プラットフォーム・救命いかだへ降ります。",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-overview.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-top.jpg" },
        { src: "/images/evidence/passenger-ship-mes-slide-2023-poster.jpg", video: "/videos/evidence/passenger-ship-mes-slide-2023.mp4" },
      ],
    },
    {
      title: "膨張式救命いかだ・水圧離脱装置",
      desc: "自動・手動離脱、投下、膨張、転覆したいかだの復正まで順に習得します。",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-1.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-2.jpg" },
      ],
    },
    {
      title: "旅客誘導・避難訓練装置",
      desc: "旅客船の通路を模した施設で、暗闇・煙の中の避難誘導、捜索、傷病者搬送を訓練します。",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-sign.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-board.jpg" },
      ],
    },
    {
      title: "VR旅客避難訓練",
      desc: "仮想の旅客船で乗客を安全な場所へ導く状況を繰り返し練習します。",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-vr-headset.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-vr-screen.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026-poster.jpg", video: "/videos/evidence/passenger-ship-vr-training-2026.mp4" },
      ],
    },
    {
      title: "船体傾斜体験訓練装置",
      desc: "船が傾いた状態を体で感じながら避難動線を身につけます。",
      media: [
        { src: "/images/evidence/passenger-ship-incline-trainer-2026.jpg" },
      ],
    },
    {
      title: "旅客船教育課程の講義",
      desc: "実地訓練の前に旅客船安全と群衆管理の原理を学びます。",
      media: [
        { src: "/images/evidence/passenger-ship-vr-lecture-2026.jpg" },
      ],
    },
    {
      title: "船舶安全案内板",
      desc: "退船、シュート・スライドの使用、救命いかだの進水、落水者対応、救命信号、安全標識。",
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
