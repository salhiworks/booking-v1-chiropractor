/**
 * Every photo on the site, in one place. Replace a file in public/images (or point
 * a value at another URL) to change it everywhere.
 *
 * All photos: Unsplash License (free for commercial use, no permission needed).
 * Credits are listed in README.md → "Photography".
 */
export const images = {
  hero: {
    src: '/images/hero-conversation-1600.webp',
    srcSet: '/images/hero-conversation-900.webp 900w, /images/hero-conversation-1600.webp 1600w',
    alt: 'Two people talking calmly on a light sofa in a bright, plant-filled consultation room',
  },
  firstVisit: {
    src: '/images/first-visit-1200.webp',
    srcSet: '/images/first-visit-700.webp 700w, /images/first-visit-1200.webp 1200w',
    alt: 'A practitioner gently guiding a standing person’s arm to look at how they move',
  },
}

export interface ServiceImage {
  src: string
  alt: string
}

const SERVICE_IMAGES: Record<string, ServiceImage> = {
  consultation: { src: '/images/service-consultation.webp', alt: 'Two people talking at a small table beside a bright window' },
  adjustment: { src: '/images/service-adjustment.webp', alt: 'A quiet treatment room with a padded table, wooden shelves and soft light' },
  followUp: { src: '/images/service-follow-up.webp', alt: 'Notes being written on a clipboard at a desk' },
  posture: { src: '/images/service-posture.webp', alt: 'A practitioner’s hands resting on a person’s shoulder to check its position' },
  mobility: { src: '/images/service-mobility.webp', alt: 'A person holding a green exercise band while being shown a movement' },
  wellness: { src: '/images/service-wellness.webp', alt: 'A wooden figure standing upright against a soft grey wall' },
}

const KEYWORDS: Array<[RegExp, keyof typeof SERVICE_IMAGES]> = [
  [/follow-?up|review|progress|return/i, 'followUp'],
  [/initial|first|consult|new/i, 'consultation'],
  [/posture|alignment|assess/i, 'posture'],
  [/sport|mobility|movement|active|stretch/i, 'mobility'],
  [/wellness|maintenance|preventive|care plan/i, 'wellness'],
  [/adjust|treatment|session/i, 'adjustment'],
]

/** A photo for any service the owner adds, matched by its name. */
export function imageForService(name: string): ServiceImage {
  const hit = KEYWORDS.find(([re]) => re.test(name))
  return SERVICE_IMAGES[hit ? hit[1] : 'adjustment']
}
