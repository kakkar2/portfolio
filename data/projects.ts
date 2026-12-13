export type ProjectType = 'open-source' | 'personal' | 'professional'

export type Project = {
  id: string
  name: string
  description: string
  tech: string[]
  links: {
    github?: string
    npm?: string
    live?: string
  }
  featured: boolean
  type: ProjectType
  npmPackage?: string // for fetching download stats later
  wip?: boolean
  image?: string
}

export const projects: Project[] = [
  {
    id: 'create-dxkit',
    name: 'create-dxkit',
    description:
      'Framework-agnostic DX tooling CLI for JS/TS projects. Sets up Husky, commitlint, release-it, Prettier with import sorting, invoked via npx create-dxkit init.',
    tech: ['Node.js', 'TypeScript', 'CLI'],
    links: {
      github: 'https://github.com/kakkar2/create-dxkit',
      npm: 'https://www.npmjs.com/package/create-dxkit',
    },
    featured: true,
    type: 'open-source',
    npmPackage: 'create-dxkit',
    image: '/previews/create-dxkit.webp',
  },
  {
    id: 'cfg-generator',
    name: 'CFG Generator',
    description:
      'AI-powered Next.js application that converts Python code into interactive control flow graphs for visualization, comparison, and code analysis.',
    tech: ['Next.js', 'TypeScript', 'React Flow', 'Tailwind CSS', 'Shadcn UI', 'AI'],
    links: {
      // github: 'https://github.com/nehaaaak/CFG-Frontend',
      live: 'https://cfg-codeflow.vercel.app',
    },
    featured: true,
    type: 'personal',
    image: '/previews/cfg-generator.webp',
  },
  {
    id: 'blog-platform',
    name: 'Blog Platform',
    description:
      'Full-stack blogging platform with secure authentication, role-based access control, and interactive commenting. MongoDB Atlas for cloud database, deployed on Vercel.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
    links: {
      // github: "https://github.com/kakkar2/blog-platform",
    },
    featured: false,
    type: 'personal',
    image: '/previews/blog-platform.webp',
  },
]
