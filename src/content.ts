/** All the text and links of the landing page. */

const base = import.meta.env.BASE_URL

export const site = {
  name: 'Kayla Burton',
  title: 'Kayla Burton | Neuroscience, Creativity & Community',
  description:
    'Kayla Burton is a neuroscience graduate student at McGill University, 2026 McCall MacBain Scholar, science communicator, and community leader exploring the intersections of cognition, digital experiences, and mental health.',
  keywords:
    'Kayla Burton, McGill University, Neuroscience, McCall MacBain Scholar, Social Neuroscience, Science Communication, Psychology, Community Leadership, Digital Mental Health',
  /** Hidden while empty. See UNCONFIRMED.md. */
  linkedin: '',
  portfolio: 'https://app.notion.com/p/Kayla-Burton-Video-Social-Content-434b0551dcd3805a9e90e7cf28c23990?source=copy_link',
  /** Public contact address. */
  email: 'kayla.burton@mail.mcgill.ca',
  /** Put PDFs in /public/files/. Hidden while empty. */
  resumeUrl: `${base}files/Kayla-Burton-Resume.pdf`,
  cvUrl: `${base}files/Kayla-Burton-CV.pdf`,
}

/** To replace the portrait, see scripts/images.mjs. */
export const portrait = {
  src: `${base}images/portrait-4x5-640.jpg`,
  srcSet: `${base}images/portrait-4x5-400.webp 400w, ${base}images/portrait-4x5-640.webp 640w`,
  alt: 'Portrait of Kayla Burton smiling, wearing a navy sleeveless top with a gold maple leaf pin and gold necklaces.',
}

export interface Logo {
  src: string
  alt: string
  href: string
  width: number
  height: number
  /** Rendered height in px, tuned so the marks look equally weighted. */
  size: number
  /** For artwork drawn for a coloured surface. */
  background?: string
}

/** Official institution logos. Publish only those you have permission to use. */
export const affiliations: Logo[] = [
  { src: `${base}images/logos/mcgill.svg`, alt: 'McGill University', href: 'https://www.mcgill.ca/', width: 171, height: 41, size: 24, background: '#ec1b2e' },
  { src: `${base}images/logos/mccall-macbain.png`, alt: 'McCall MacBain Scholars', href: 'https://mccallmacbainscholars.org/', width: 710, height: 165, size: 40 },
  { src: `${base}images/logos/wilfrid-laurier.png`, alt: 'Wilfrid Laurier University', href: 'https://www.wlu.ca/', width: 800, height: 241, size: 36 },
  { src: `${base}images/logos/perimeter-institute.svg`, alt: 'Perimeter Institute', href: 'https://perimeterinstitute.ca/', width: 181, height: 60, size: 36 },
  { src: `${base}images/logos/city-of-kitchener.png`, alt: 'City of Kitchener', href: 'https://www.kitchener.ca/', width: 361, height: 258, size: 48 },
]

export const biography = [
  'My interests lie at the intersection of human cognition, digital experiences, and mental health. At McGill, I look at how social and digital interactions shape memory, attention, and emotion, including how people’s physiology, movement, and speech align during conversation.',
  'I completed an Honours BSc in Psychology and Neuroscience, with a minor in Chemistry, at Wilfrid Laurier University. Outside of my academic work, my background spans science communication, mentorship, and community leadership.',
]

export const lookingAhead =
  'My long-term goal is to build on my undergraduate research in digital mental health and AI. I want to design practical interventions that can be integrated into school boards, workplace training, and everyday settings, helping people navigate the negative impacts of AI without fully rejecting a technology that is shaping our future.'

/** One dated line of the academic record. */
export interface Entry {
  dates?: string
  title: string
  place?: string
  text?: string
  bullets?: string[]
  link?: { label: string; href: string }
}

export const education: Entry[] = [
  {
    dates: '2026 – 2028 (expected)',
    title: 'Master of Science in Neuroscience',
    place: 'McGill University, Integrated Program in Neuroscience',
    text: 'My current research investigates how two people’s physiology (heart activity and respiration via BIOPAC), body movement (Qualisys motion capture), and speech influence each other across emotional conversations.',
  },
  {
    dates: '2022 – 2026',
    title: 'Honours BSc in Psychology and Neuroscience',
    place: 'Wilfrid Laurier University',
    text: 'Minor in Chemistry. My honours thesis explored how digital content influences emotional responses, and how digital literacy education could potentially mitigate negative mental health outcomes.',
    link: {
      label: 'Read honours thesis (PDF)',
      href: `${base}files/Kayla-Burton-Honours-Thesis.pdf`,
    },
  },
]

export const awards: Entry[] = [
  {
    dates: '2026',
    title: 'McCall MacBain Scholarship',
    place: 'McGill University',
    text: 'One of 20 Canadians in the sixth cohort of Canada’s largest leadership-based scholarship for master’s and professional studies.',
  },
  {
    dates: '2026',
    title: 'Don Smith Award',
    place: 'Wilfrid Laurier University',
    text: 'For lasting contributions to Laurier Recreation.',
  },
  {
    dates: '2027 Viewbook',
    title: 'Campus Changemaker feature',
    place: 'Wilfrid Laurier University',
    text: 'Featured for research interests and campus leadership.',
  },
]

export const communication: Entry[] = [
  {
    dates: '2026',
    title: 'Video Creator and Editor',
    place: 'Perimeter Institute for Theoretical Physics',
    text: 'Produced video and digital media content, working with researchers, students, and staff to communicate physics research to public audiences.',
    bullets: [
      '17.8M+ combined short-form video views (~7.9M on Instagram and 10M on YouTube Shorts).',
      'Top-performing videos reached 9.6M views on YouTube Shorts and 6.8M on Instagram.',
    ],
  },
  {
    dates: '2024 – 2026',
    title: 'Marketing and Communications Supervisor',
    place: 'Laurier Athletics and Recreation',
    text: 'Led social media and marketing communications.',
  },
]

export const leadership: Entry[] = [
  {
    title: 'Co-founder, Black Students in Science',
    place: 'Wilfrid Laurier University',
    text: 'A supportive campus community built around representation, belonging, and student support in the sciences.',
  },
  {
    dates: '2024 – 2026',
    title: 'Youth Drop-In Team Lead',
    place: 'City of Kitchener',
    text: 'Worked in youth drop-in programs, first as a youth leader and then as team lead.',
  },
  {
    dates: '2025 – 2026',
    title: 'Recreational Dance Instructor',
    place: 'Wilfrid Laurier University',
    text: 'Taught Afro-fusion dance.',
  },
  {
    title: 'The Islands: Laurier’s Caribbean Student Association',
    place: 'Wilfrid Laurier University',
    text: 'Helped run the student association.',
  },
]

/* Sources for these and for the claims above: see VERIFICATION.md. */
export const press = [
  {
    publication: 'Ron Fanfair',
    title: 'Kayla Burton turns passion for learning into prestigious scholarship',
    href: 'https://www.ronfanfair.com/home/2026/5/25/kayla-burton-turns-passion-for-learning-into-prestigious-scholarship',
    date: 'May 2026',
  },
  {
    publication: 'McGill Faculty of Medicine and Health Sciences',
    title: 'Seven incoming FMHS students win McCall MacBain scholarships',
    href: 'https://healthenews.mcgill.ca/seven-incoming-fmhs-students-win-mccall-macbain-scholarships/',
    date: 'May 2026',
  },
  {
    publication: 'Wilfrid Laurier University',
    title:
      'Laurier Neuroscience student Kayla Burton receives McCall MacBain Scholarship to pursue a fully funded master’s degree',
    href: 'https://www.wlu.ca/news/news-releases/2026/may/laurier-neuroscience-student-kayla-burton-receives-mccall-macbain-scholarship-to-pursue-a-fully-funded-masters-degree.html',
    date: 'May 2026',
  },
  {
    publication: 'Laurier Recreation',
    title: 'Announcing the winners of the 2026 Soar Awards',
    href: 'https://recreation.laurierathletics.com/news/2026/4/13/staff-announcing-the-winners-of-the-2026-soar-awards.aspx',
    date: 'Apr 2026',
  },
  {
    publication: 'McCall MacBain Scholars',
    title: 'Kayla Burton (scholar profile)',
    href: 'https://mccallmacbainscholars.org/bio/kayla-burton/',
    date: '2026',
  },
  {
    publication: 'Wilfrid Laurier University',
    title: 'President’s Report 2025–2026',
    href: 'https://www.wlu.ca/about/governance/senior-leadership/president/assets/resources/presidents-report-2025-2026.html',
    date: '2025–2026',
  },
  {
    publication: 'Wilfrid Laurier University',
    title: '2027 Undergraduate Viewbook, pages 12–13',
    href: 'https://wlu.ca/future-students/undergraduate/assets/documents/laurier-domestic-viewbook.pdf#page=14',
    date: '2027 edition',
  },
]

export interface FeaturedVideo {
  id: string
  platform: 'YouTube' | 'Instagram'
  title: string
  embedUrl: string
  url: string
}

export interface ManagedChannel {
  name: string
  platforms: string
  role: string
  dates: string
  url: string
}

export const creativePortfolio = {
  intro:
    'I edit short-form video and run social content for brands and organizations. Self-taught since age 12, working in Premiere Pro, CapCut, Final Cut Pro and more.',
  videos: [
    {
      id: 'yt-yN79mCiT5cU',
      platform: 'YouTube',
      title: 'YouTube Short',
      embedUrl: 'https://www.youtube.com/embed/yN79mCiT5cU',
      url: 'https://youtube.com/shorts/yN79mCiT5cU?si=nF1TohKSdjDg2jxJ',
    },
    {
      id: 'ig-DZXrRMhtt3A',
      platform: 'Instagram',
      title: 'Instagram Reel 1',
      embedUrl: 'https://www.instagram.com/reel/DZXrRMhtt3A/embed/',
      url: 'https://www.instagram.com/reel/DZXrRMhtt3A/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'ig-DSaktsukX0X',
      platform: 'Instagram',
      title: 'Instagram Reel 2',
      embedUrl: 'https://www.instagram.com/reel/DSaktsukX0X/embed/',
      url: 'https://www.instagram.com/reel/DSaktsukX0X/?jplx=MWtvaDJ0NXFzNTJ6MA==',
    },
    {
      id: 'ig-DVJtjkjEQvw',
      platform: 'Instagram',
      title: 'Instagram Reel 3',
      embedUrl: 'https://www.instagram.com/reel/DVJtjkjEQvw/embed/',
      url: 'https://www.instagram.com/reel/DVJtjkjEQvw/?lqvp=MW14dHhiaGs1ZGtlbA==',
    },
    {
      id: 'ig-DVrGNzjEdUT',
      platform: 'Instagram',
      title: 'Instagram Reel 4',
      embedUrl: 'https://www.instagram.com/reel/DVrGNzjEdUT/embed/',
      url: 'https://www.instagram.com/reel/DVrGNzjEdUT/?dmpr=NXk3OXcybTZzaXB6',
    },
  ] satisfies FeaturedVideo[],
  channels: [
    {
      name: '@wlurecreation',
      platforms: 'Instagram',
      role: 'Social Media Assistant, then Marketing & Communications Supervisor',
      dates: 'Sept 2023 to Apr 2026',
      url: 'https://www.instagram.com/wlurecreation/',
    },
    {
      name: 'Perimeter Institute',
      platforms: 'Instagram / TikTok / YouTube / BlueSky / LinkedIn',
      role: 'Video Creator & Editor',
      dates: 'May – August 2025; May – July 2026',
      url: 'https://www.instagram.com/perimeterinstitute/',
    },
  ] satisfies ManagedChannel[],
  tools: [
    'Premiere Pro',
    'CapCut',
    'Final Cut Pro',
    'content planning and scheduling',
    'closed captions',
    'performance tracking',
  ],
  email: 'kburton707@gmail.com',
}
