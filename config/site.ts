export type LinkPreview = {
  title: string
  host: string
  image: { src: string; width: number; height: number }
}

export type BioSegment =
  | string
  | { type: 'link'; text: string; href: string; preview?: LinkPreview }
  | { type: 'emphasis'; text: string }

export type BioParagraph = BioSegment[]

export const siteConfig = {
  name: 'Lalit Kakkar',
  role: 'Full Stack Developer',
  githubLogin: 'kakkar2',
  avatar: {
    src: '/lalit-avatar.webp',
    alt: 'Portrait of Lalit Kakkar',
    objectPosition: '50% 20%',
  },
  location: {
    city: 'Agra',
    country: 'India',
    timeZone: 'Asia/Kolkata',
  } as const,
  bio: 'I build scalable web applications and clean user interfaces. I enjoy crafting good developer experience and occasionally ship side projects.',
  bioParagraphs: [
    [
      "I'm a full-stack developer who thinks in systems as much as interfaces—from how data flows and scales under load to how a page feels on the first tap. Lately that also means weaving AI into real product workflows where it earns its keep.",
    ],
    [
      'Outside of client work, I build developer tooling and full-stack software—including ',
      {
        type: 'link',
        text: 'create-dxkit',
        href: 'https://www.npmjs.com/package/create-dxkit',
        preview: {
          title: 'create-dxkit',
          host: 'npmjs.com',
          image: {
            src: '/previews/create-dxkit.webp',
            width: 480,
            height: 222,
          },
        },
      },
      ' for standardized JS/TS project setup and ',
      {
        type: 'link',
        text: 'CFG Generator',
        href: 'https://cfg-codeflow.vercel.app',
        preview: {
          title: 'CFG Generator',
          host: 'cfg-codeflow.vercel.app',
          image: {
            src: '/previews/cfg-generator.webp',
            width: 480,
            height: 222,
          },
        },
      },
      ' for turning Python code into interactive control-flow graphs.',
    ],
  ] satisfies BioParagraph[],
  url: 'https://lalitkakkar.vercel.app',
  email: 'lalitkakkar50@gmail.com',
  phone: '+91-8433408211',
  resumeUrl: 'https://drive.google.com/file/d/1d3O0BILXMaeBrF0IuZ5--oqSdeWbrczj/preview',
  links: {
    github: 'https://github.com/kakkar2',
    twitter: 'https://x.com/LalitKakkar7',
    linkedin: 'https://linkedin.com/in/lalit-kakkar50',
    email: 'mailto:lalitkakkar50@gmail.com',
    npm: 'https://www.npmjs.com/package/create-dxkit',
  },
  featuredPackage: {
    name: 'create-dxkit',
    href: 'https://www.npmjs.com/package/create-dxkit',
    description: 'a framework-agnostic DX setup tool for any JS/TS project.',
  },
}

export const schema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  jobTitle: siteConfig.role,
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.twitter,
    siteConfig.links.npm,
  ],
  knowsAbout: [
    'React.js',
    'Next.js',
    'TypeScript',
    'Node.js',
    'MongoDB',
    'Full Stack Development',
    'Open Source',
  ],
}
