import type { AffiliationEntry, ExperienceEntry } from "../en/experience";

export const experience: ExperienceEntry[] = [
  {
    period: "2024.07 - 2025.06",
    role: "방문연구원",
    org: "미국 미주리주립대학교(University of Missouri)",
  },
  {
    period: "2020.09 - 2022.12",
    role: "교육본부장",
    org: "한국해양수산연수원",
  },
  {
    period: "2014.08 - 2015.12",
    role: "기획조정실장",
    org: "한국해양수산연수원",
  },
  {
    period: "2013.02 - 2014.07",
    role: "신성장교육처장 · 해양플랜트인력개발센터장",
    org: "한국해양수산연수원",
  },
  {
    period: "2010.01 - 2013.01",
    role: "교육개발팀장 · 양성교육팀장 (현 오션폴리텍팀)",
    org: "한국해양수산연수원",
  },
  {
    period: "2006.01 - 2009.01",
    role: "전략기획팀장 · 기획혁신팀장",
    org: "한국해양수산연수원",
    detail:
      "한국해양수산연수원 본원을 부산 남구에서 영도구로 이전·신축하는 사업을 기획하고 주도적으로 추진했습니다.",
    images: ["/images/evidence/kimft-opening-2011.jpg"],
  },
  {
    period: "2001.06 - 현재",
    role: "교수",
    org: "한국해양수산연수원",
    detail:
      "2001년부터 여객선 교육과정, 2005년부터 선박교통관제사(VTS) 국제자격인증교육과정 책임교수를 맡고 있습니다.",
  },
  {
    period: "1994.03 - 2001.05",
    role: "항해사 · 선주감독관",
    org: "한진해운",
    detail: "국내 최초 LNG 운반선을 인수했습니다.",
  },
];

export const education = [
  {
    period: "2004 - 2018",
    degree: "공학박사, 해사안전환경",
    school: "한국해양대학교",
  },
  {
    period: "2002 - 2004",
    degree: "공학석사, 해사안전환경",
    school: "한국해양대학교",
  },
  {
    period: "1990 - 1994",
    degree: "공학사, 해사수송과학",
    school: "한국해양대학교",
  },
];

export const currentAffiliations: AffiliationEntry[] = [
  {
    role: "대표",
    org: "(사)한국해양안전진흥협회",
    period: "2023.12 - 현재",
  },
  {
    role: "부회장",
    org: "한국항해항만학회",
    period: "2026.01 - 현재",
  },
  {
    role: "고문 · 위원, IMO 전문가 위원회",
    org: "해양수산부 해사안전정책과",
    period: "2023.12 - 현재",
  },
  {
    role: "위원, 규제혁신위원회",
    org: "해양수산부 (해운해사항만 분과)",
    period: "2021.03 - 현재",
  },
  {
    role: "교육정책분과위원장 · 편집위원",
    org: "해양환경안전학회",
    period: "2021.06 - 현재",
  },
  {
    role: "평가위원",
    org: "산업기술혁신평가단, 산업통상자원부",
    period: "2017 - 현재",
  },
  {
    role: "정책자문위원",
    org: "남해지방해양경찰청",
    period: "2018.03 - 현재",
  },
  {
    role: "위원",
    org: "부산광역시 해양교육협의회",
    period: "2022.03 - 현재",
  },
  {
    role: "위원",
    org: "해양수산안전 교육자문단, 해양수산부",
    period: "2022.12 - 현재",
    images: [
      "/images/evidence/mof-advisory-appointment-2022-01.jpg",
      "/images/evidence/mof-advisory-appointment-2022-02.jpg",
    ],
  },
  {
    role: "평가위원, IRIS 범부처 국가연구개발과제",
    org: "국가과학기술지식정보서비스",
    period: "2024 - 현재",
  },
  {
    role: "위원, 북극항로 운항인력 양성 선박조종시뮬레이터 도입사업",
    org: "해양수산부",
    period: "2025.10 - 현재",
  },
];

export const passengerTraining: import("../en/experience").PassengerTrainingBlock = {
  kicker: "2001 – 현재 · 여객선 교육과정 책임교수",
  title: "한국해양수산연수원 여객선 교육 훈련장비",
  body:
    "2001년부터 책임교수로 맡아 온 여객선 교육과정에서 교육생이 직접 몸으로 익히는 훈련장비입니다. 카드를 누르면 장비별 사진과 영상을 볼 수 있습니다.",
  groups: [
    {
      title: "해상탈출장비(MES) 수직형 슈트",
      desc: "수조 위 수직 슈트로 아래 구명뗏목까지 직접 내려갑니다.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-liferaft.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-entrance.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-chute-sign.jpg" },
      ],
    },
    {
      title: "해상탈출장비(MES) 경사형 슬라이드",
      desc: "경사 슬라이드를 타고 팽창식 플랫폼·구명뗏목으로 내려갑니다.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-overview.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-mes-slide-top.jpg" },
        { src: "/images/evidence/passenger-ship-mes-slide-2023-poster.jpg", video: "/videos/evidence/passenger-ship-mes-slide-2023.mp4" },
      ],
    },
    {
      title: "팽창식 구명뗏목·수압이탈장치",
      desc: "자동·수동 이탈, 투하, 팽창, 뒤집힌 뗏목 바로 세우기까지 순서대로 익힙니다.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-1.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-liferaft-hru-2.jpg" },
      ],
    },
    {
      title: "여객유도 및 대피 훈련장비",
      desc: "여객선 복도를 본뜬 시설에서 암흑·연기 속 대피 유도, 수색, 환자 이송을 훈련합니다.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-sign.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-evacuation-room-board.jpg" },
      ],
    },
    {
      title: "VR 여객 대피 훈련",
      desc: "가상 여객선에서 승객을 안전한 곳으로 이끄는 상황을 반복해 연습합니다.",
      media: [
        { src: "/images/evidence/passenger-ship-facility-2023-vr-headset.jpg" },
        { src: "/images/evidence/passenger-ship-facility-2023-vr-screen.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026.jpg" },
        { src: "/images/evidence/passenger-ship-vr-training-2026-poster.jpg", video: "/videos/evidence/passenger-ship-vr-training-2026.mp4" },
      ],
    },
    {
      title: "선체 경사 체험 훈련장비",
      desc: "배가 기울어진 상태를 몸으로 느끼며 대피 동선을 익힙니다.",
      media: [
        { src: "/images/evidence/passenger-ship-incline-trainer-2026.jpg" },
      ],
    },
    {
      title: "여객선 교육과정 강의",
      desc: "현장 훈련에 앞서 여객선 안전과 군중관리 원리를 배웁니다.",
      media: [
        { src: "/images/evidence/passenger-ship-vr-lecture-2026.jpg" },
      ],
    },
    {
      title: "선박 안전 안내판",
      desc: "퇴선, 슈트·슬라이드 사용, 구명뗏목 진수, 익수자 대응, 인명구조신호, 안전표지.",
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
