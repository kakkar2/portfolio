export type StackItem = {
  name: string
  icon?: string
  core?: boolean
  href?: string
}

export type StackCategory = {
  id: string
  label: string
  shortLabel: string
  summary: string
  items: StackItem[]
}

export const stack: StackCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    shortLabel: 'Frontend',
    summary: 'Interfaces, state, and motion',
    items: [
      { name: 'TypeScript', icon: 'logos:typescript-icon', core: true },
      { name: 'JavaScript', icon: 'logos:javascript' },
      { name: 'React.js', icon: 'logos:react', core: true },
      { name: 'Next.js', icon: 'logos:nextjs-icon', core: true },
      { name: 'Tailwind CSS', icon: 'logos:tailwindcss-icon', core: true },
      { name: 'shadcn/ui', icon: 'simple-icons:shadcnui' },
      { name: 'Framer Motion', icon: 'simple-icons:framer' },
      { name: 'Redux Toolkit', icon: 'logos:redux' },
      { name: 'TanStack Query', icon: 'simple-icons:tanstack' },
      { name: 'React Native', icon: 'logos:react' },
      { name: 'Expo', icon: 'simple-icons:expo' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Systems',
    shortLabel: 'Backend',
    summary: 'APIs, auth, and runtime logic',
    items: [
      { name: 'Node.js', icon: 'logos:nodejs-icon', core: true },
      { name: 'Express.js', icon: 'simple-icons:express' },
      { name: 'NestJS', icon: 'logos:nestjs', core: true },
      { name: 'REST APIs', icon: 'mdi:api' },
      { name: 'JWT', icon: 'simple-icons:jsonwebtokens' },
    ],
  },
  {
    id: 'database',
    label: 'Data & Storage',
    shortLabel: 'Data',
    summary: 'Schemas, queries, and persistence',
    items: [
      { name: 'PostgreSQL', icon: 'logos:postgresql', core: true },
      { name: 'MongoDB', icon: 'logos:mongodb-icon', core: true },
      { name: 'Drizzle', icon: 'simple-icons:drizzle' },
      { name: 'Mongoose', icon: 'simple-icons:mongoose' },
      { name: 'Firebase', icon: 'logos:firebase' },
    ],
  },
  {
    id: 'tooling',
    label: 'Tooling & Infra',
    shortLabel: 'Tooling',
    summary: 'Shipping, DX, and open source',
    items: [
      { name: 'Git', icon: 'logos:git-icon', core: true },
      { name: 'GitHub', icon: 'mdi:github' },
      { name: 'Docker', icon: 'logos:docker-icon', core: true },
      { name: 'AWS S3', icon: 'logos:aws-s3' },
      { name: 'Vercel', icon: 'logos:vercel-icon', core: true },
      { name: 'npm', icon: 'logos:npm-icon' },
      { name: 'Postman', icon: 'logos:postman-icon' },
      { name: 'Cloudinary', icon: 'simple-icons:cloudinary' },
      {
        name: 'create-dxkit',
        icon: 'logos:npm-icon',
        core: true,
        href: 'https://www.npmjs.com/package/create-dxkit',
      },
    ],
  },
]
