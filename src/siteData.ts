import heroImage from './assets/woomeong/premium-hero-v2.jpg'
import diningImage from './assets/woomeong/premium-dining-v2.jpg'
import detailImage from './assets/woomeong/detail-premium.jpg'
import loungeImage from './assets/woomeong/premium-living-v2.jpg'
import bedroomImage from './assets/woomeong/premium-bedroom-v2.jpg'
import archiveLiving from './assets/woomeong/archive-living.jpg'
import archiveConsole from './assets/woomeong/archive-console.jpg'
import archiveDining from './assets/woomeong/archive-dining.jpg'
import archiveMedia from './assets/woomeong/archive-media.jpg'
import archiveStudy from './assets/woomeong/archive-study.jpg'
import craftImage from './assets/woomeong/brand-workshop-v3.jpg'
import hardwareImage from './assets/woomeong/brand-hardware-v3.jpg'
import materialsImage from './assets/woomeong/brand-materials-v3.jpg'

export const heroImages = [heroImage, loungeImage, diningImage, bedroomImage]
export { heroImage, diningImage, detailImage, loungeImage, bedroomImage, archiveLiving, archiveConsole, archiveMedia, craftImage, hardwareImage, materialsImage }

export const archiveItems = [
  { no: '05', category: 'LIVING', name: 'SOLACE LIVING', image: archiveLiving },
  { no: '06', category: 'LOUNGE', name: 'ARC CONSOLE', image: archiveConsole },
  { no: '07', category: 'DINING', name: 'LUMEN DINING', image: archiveDining },
  { no: '08', category: 'LIVING', name: 'NOIR MEDIA', image: archiveMedia },
  { no: '09', category: 'STUDY', name: 'ATELIER STUDY', image: archiveStudy },
] as const

export const portfolioDetails = [
  {
    no: '01',
    date: '2025. 03. 04 — 2025. 04. 18',
    type: 'RESIDENTIAL · LIVING',
    designer: 'WOOMYEONG DESIGN TEAM',
    assistant: 'CRAFT & STYLING TEAM',
    philosophy: {
      ko: '넓게 이어지는 거실의 수평선을 해치지 않도록 가구의 높이를 낮추고, 깊은 착석감과 단단한 석재의 대비로 공간의 중심을 만들었습니다. 장식보다 소재의 질감과 여백이 오래 남는 장면을 지향했습니다.',
      en: 'Low profiles preserve the long horizon of the living room, while deep seating and solid stone establish a calm centre. Texture and negative space, rather than ornament, shape the lasting impression.',
    },
    gallery: [detailImage, loungeImage, archiveLiving, archiveConsole],
  },
  {
    no: '02',
    date: '2025. 04. 21 — 2025. 05. 30',
    type: 'RESIDENTIAL · LOUNGE',
    designer: 'WOOMYEONG DESIGN TEAM',
    assistant: 'SPATIAL STYLING TEAM',
    philosophy: {
      ko: '창을 통해 들어오는 빛이 가구의 곡선을 따라 자연스럽게 흐르도록 배치했습니다. 부드러운 부클레와 차가운 브론즈의 온도 차이를 조율해 개방적이면서도 편안한 라운지를 완성했습니다.',
      en: 'The arrangement lets natural light travel across the furniture’s curves. Soft bouclé and cool bronze are balanced to create a lounge that feels both open and intimate.',
    },
    gallery: [heroImage, detailImage, archiveConsole, archiveStudy],
  },
  {
    no: '03',
    date: '2025. 06. 09 — 2025. 07. 11',
    type: 'RESIDENTIAL · DINING',
    designer: 'WOOMYEONG DESIGN TEAM',
    assistant: 'MATERIAL RESEARCH TEAM',
    philosophy: {
      ko: '식사와 대화가 오래 이어지는 장면을 상상하며 테이블을 공간의 축으로 삼았습니다. 짙은 목재의 깊이와 밝은 패브릭의 촉감을 대비해 선명하지만 부담스럽지 않은 다이닝을 제안합니다.',
      en: 'The table becomes the room’s central axis, designed for meals and conversations that linger. Dark timber and light tactile fabric create a dining space that is defined without feeling heavy.',
    },
    gallery: [archiveDining, detailImage, archiveLiving, diningImage],
  },
  {
    no: '04',
    date: '2025. 08. 18 — 2025. 09. 26',
    type: 'RESIDENTIAL · BEDROOM',
    designer: 'WOOMYEONG DESIGN TEAM',
    assistant: 'LIGHTING & STYLING TEAM',
    philosophy: {
      ko: '휴식에 필요한 기능을 하나의 낮은 실루엣 안에 정리했습니다. 월넛과 누벅의 차분한 촉감, 간접 조명이 만드는 깊이를 통해 하루의 속도를 천천히 낮추는 침실을 완성했습니다.',
      en: 'Essential functions are resolved within one low silhouette. Walnut, nubuck and gentle indirect light slow the pace of the day and give the bedroom a quiet sense of depth.',
    },
    gallery: [archiveStudy, detailImage, archiveMedia, heroImage],
  },
  {
    no: '05', date: '2025. 10. 02 — 2025. 10. 31', type: 'RESIDENTIAL · LIVING', designer: 'WOOMYEONG DESIGN TEAM', assistant: 'CRAFT & STYLING TEAM',
    philosophy: { ko: '낮은 가구와 따뜻한 소재를 중심으로 시선이 자연스럽게 머무는 거실을 구성했습니다. 형태를 과장하지 않고 사용자의 움직임과 빛의 방향에 맞춰 편안한 균형을 찾았습니다.', en: 'Low furniture and warm materials create a living room where the eye can settle. Restrained forms respond to movement and daylight for a quietly comfortable balance.' },
    gallery: [loungeImage, detailImage, archiveConsole, archiveMedia],
  },
  {
    no: '06', date: '2025. 11. 05 — 2025. 11. 28', type: 'RESIDENTIAL · LOUNGE', designer: 'WOOMYEONG DESIGN TEAM', assistant: 'MATERIAL RESEARCH TEAM',
    philosophy: { ko: '하나의 콘솔이 공간의 표정을 바꿀 수 있도록 비례와 마감에 집중했습니다. 건축적인 선과 섬세한 디테일을 겹쳐 조용하지만 분명한 존재감을 만들었습니다.', en: 'Careful proportion and finish allow a single console to transform the room. Architectural lines and precise details give it a quiet but distinct presence.' },
    gallery: [archiveLiving, detailImage, archiveStudy, diningImage],
  },
  {
    no: '07', date: '2026. 01. 06 — 2026. 02. 13', type: 'RESIDENTIAL · DINING', designer: 'WOOMYEONG DESIGN TEAM', assistant: 'SPATIAL STYLING TEAM',
    philosophy: { ko: '빛이 모이는 자리에 다이닝을 두고 좌석마다 편안한 여백을 확보했습니다. 매일 사용하는 공간인 만큼 소재의 내구성과 손에 닿는 감촉을 함께 고려했습니다.', en: 'The dining setting occupies the brightest part of the home, with generous space around every seat. Durability and tactile comfort guide a room designed for daily use.' },
    gallery: [diningImage, detailImage, archiveMedia, heroImage],
  },
  {
    no: '08', date: '2026. 02. 16 — 2026. 03. 20', type: 'RESIDENTIAL · LIVING', designer: 'WOOMYEONG DESIGN TEAM', assistant: 'LIGHTING & STYLING TEAM',
    philosophy: { ko: '미디어 기능을 시각적으로 정돈하고 주변 가구와 하나의 선으로 이어지도록 설계했습니다. 어두운 톤 안에서도 재료의 결이 충분히 드러나는 깊이 있는 거실을 완성했습니다.', en: 'Media functions are visually organised along one continuous architectural line. Subtle grain and layered dark tones bring depth to the living room.' },
    gallery: [archiveConsole, loungeImage, detailImage, archiveStudy],
  },
  {
    no: '09', date: '2026. 04. 01 — 2026. 04. 30', type: 'RESIDENTIAL · STUDY', designer: 'WOOMYEONG DESIGN TEAM', assistant: 'CRAFT & STYLING TEAM',
    philosophy: { ko: '집중과 휴식이 자연스럽게 전환되는 개인 서재를 제안했습니다. 수납은 시야에서 정돈하고, 손이 자주 닿는 영역에는 따뜻한 목재와 부드러운 패브릭을 사용했습니다.', en: 'This private study shifts naturally between focus and rest. Storage is kept visually calm, while timber and soft textiles warm the areas touched most often.' },
    gallery: [archiveMedia, heroImage, archiveLiving, detailImage],
  },
] as const
