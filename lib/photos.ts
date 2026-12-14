/*
 * One place for every real photo used on the home page.
 * To change a picture, edit the `src` below (files live in /public/images).
 * `pos` is the focus point when a photo is cropped (x% y%).
 *
 * IMPORTANT: confirm each school's name against its photos. The school groupings below are a best guess
 * from uniforms and signs. Also confirm each school has given written consent before photos go live.
 *
 * Once an Outreach report exists in the panel for a school, its own gallery replaces these automatically.
 */
export type Photo = { src: string; alt: string; pos?: string }

export const photos = {
  // Ogidan Grammar School
  ogidanSign:   { src: '/images/photo-1.jpg',  pos: '50% 55%', alt: 'Ogidan Grammar School students holding a sign that reads A clean, safe, healthy and sustainable environment' },
  ogidanGroup:  { src: '/images/photo6.jpg',   pos: '50% 60%', alt: 'Pupils and facilitators outside the school holding handwritten pledge signs' },
  ogidanPledge: { src: '/images/photo11.jpg',  pos: '50% 62%', alt: 'Pupils in pink uniforms holding coloured signs outside their school' },

  // Nawarudeen Grammar School
  nawaLesson:   { src: '/images/photo7.jpg',   pos: '50% 45%', alt: 'A facilitator leading a climate session with students seated at their desks' },
  nawaActivity: { src: '/images/photo9.jpg',   pos: '50% 35%', alt: 'A facilitator guiding a student through an activity sheet in class' },
  nawaClass:    { src: '/images/photo4.jpg',   pos: '50% 60%', alt: 'Students in blue uniforms taking part in a classroom session' },
  nawaDesk:     { src: '/images/photo5.jpg',   pos: '50% 40%', alt: 'Students and a facilitator working through an activity together' },

  // Bello Memorial Primary School
  belloSign:    { src: '/images/photo3.jpg',   pos: '50% 40%', alt: 'Pupils holding a yellow sign that reads Small actions, big impact. Be an Ecochampion' },
  belloClass:   { src: '/images/photo12.jpg',  pos: '50% 55%', alt: 'Pupils in pink uniforms in their classroom during the workshop' },

  // Story-section collage
  collageMain:  { src: '/images/photo2.jpg',   pos: '50% 55%', alt: 'Pupils lined up outside their school holding handwritten signs' },
  collagePledge:{ src: '/images/photo13.jpg',  pos: '50% 40%', alt: 'Students holding a handwritten sign that reads I am an Ecochampion' },
  collageFacil: { src: '/images/photo10.jpg',  pos: '50% 40%', alt: 'An Ecolara facilitator sitting with students during a classroom session' },
} satisfies Record<string, Photo>

export type StoryData = {
  title: string
  blurb: string
  href: string
  meta?: string
  slides: Photo[]
}

// Fallback stories (the three real outreach sessions). Used until outreach reports exist in the panel.
export const staticStories: StoryData[] = [
  {
    title: 'Nawarudeen Grammar School',
    blurb: 'Students explored the 3Rs and left with a working plan to reduce plastic waste around their compound.',
    href: '/impact',
    slides: [photos.nawaLesson, photos.nawaActivity, photos.nawaClass, photos.nawaDesk],
  },
  {
    title: 'Ogidan Grammar School',
    blurb: '"A clean, safe, healthy and sustainable environment," in their own words, after our Green Health Workshop.',
    href: '/impact',
    slides: [photos.ogidanSign, photos.ogidanGroup, photos.ogidanPledge],
  },
  {
    title: 'Bello Memorial Primary',
    blurb: 'Younger students met climate change for the first time through games, a puzzle, and a pledge.',
    href: '/impact',
    slides: [photos.belloSign, photos.belloClass],
  },
]
