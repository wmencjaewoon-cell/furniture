import heroImage from './assets/woomeong/hero-premium.jpg'
import diningImage from './assets/woomeong/dining-premium.jpg'
import detailImage from './assets/woomeong/detail-premium.jpg'
import loungeImage from './assets/woomeong/portfolio-lounge.jpg'
import bedroomImage from './assets/woomeong/portfolio-bedroom.jpg'
import archiveLiving from './assets/woomeong/archive-living.jpg'
import archiveConsole from './assets/woomeong/archive-console.jpg'
import archiveDining from './assets/woomeong/archive-dining.jpg'
import archiveMedia from './assets/woomeong/archive-media.jpg'
import archiveStudy from './assets/woomeong/archive-study.jpg'

export const heroImages = [heroImage, loungeImage, diningImage, bedroomImage]
export { heroImage, diningImage, detailImage, loungeImage, bedroomImage, archiveConsole, archiveMedia }

export const archiveItems = [
  { no: '05', category: 'LIVING', name: 'SOLACE LIVING', image: archiveLiving },
  { no: '06', category: 'LOUNGE', name: 'ARC CONSOLE', image: archiveConsole },
  { no: '07', category: 'DINING', name: 'LUMEN DINING', image: archiveDining },
  { no: '08', category: 'LIVING', name: 'NOIR MEDIA', image: archiveMedia },
  { no: '09', category: 'STUDY', name: 'ATELIER STUDY', image: archiveStudy },
] as const
