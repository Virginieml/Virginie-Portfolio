import {
  Braces, Cloud, Code2, Database, FileText, Flame, GitBranch, Globe,
  Layers, Monitor, Network, Package, Palette, Rocket, Route, Send,
  Server, ShieldCheck, Terminal, Wrench, Zap, Bug, RefreshCw, KeyRound,
  Search,
} from 'lucide-react'
import Button from '../components/Button'

const categories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    tagline: 'Interfaces people see, touch and enjoy.',
    Icon: Monitor,
    accent: 'electric',
    items: [
      { name: 'HTML5', Icon: Code2, desc: 'Semantic page structure and accessible markup.' },
      { name: 'CSS3', Icon: Palette, desc: 'Layouts, responsive design and styling.' },
      { name: 'JavaScript (ES6+)', Icon: Braces, desc: 'Interactive behaviour and modern language features.' },
      { name: 'React.js', Icon: Layers, desc: 'Reusable components, props, state and hooks.' },
      { name: 'Tailwind CSS', Icon: Zap, desc: 'Fast, consistent, utility-first styling.' },
      { name: 'Vite', Icon: Rocket, desc: 'Quick development server and production builds.' },
      { name: 'React Router DOM', Icon: Route, desc: 'Multi-page navigation inside a React app.' },
      { name: 'Axios', Icon: Send, desc: 'Sending requests to APIs from the front end.' },
      { name: 'Lucide React', Icon: Globe, desc: 'Clean, consistent icons for interfaces.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    tagline: 'The server logic behind every screen.',
    Icon: Server,
    accent: 'neon',
    items: [
      { name: 'Node.js', Icon: Server, desc: 'Running JavaScript on the server.' },
      { name: 'Express.js', Icon: Network, desc: 'Building servers, routes and middleware.' },
      { name: 'JavaScript (Server-side)', Icon: Braces, desc: 'Application logic, validation and data handling.' },
      { name: 'REST API Development', Icon: Send, desc: 'Endpoints that apps use to exchange data.' },
      { name: 'API Routing', Icon: Route, desc: 'Organising endpoints by resource and action.' },
      { name: 'CORS', Icon: ShieldCheck, desc: 'Controlling which front ends may call the API.' },
      { name: 'Firebase Admin', Icon: KeyRound, desc: 'Secure server-side access to Firebase services.' },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    tagline: 'Storing, retrieving and managing real data.',
    Icon: Database,
    accent: 'electric',
    items: [
      { name: 'Firebase', Icon: Flame, desc: 'Cloud database and backend services, including Firestore.' },
      { name: 'Firebase Admin', Icon: KeyRound, desc: 'Reading and writing data securely from the back end.' },
      { name: 'CRUD Operations', Icon: RefreshCw, desc: 'Create, Read, Update and Delete records.' },
      { name: 'Database Management', Icon: Database, desc: 'Structuring and maintaining application data.' },
    ],
  },
  {
    id: 'api',
    title: 'API Development & Documentation',
    tagline: 'APIs that are tested and easy to understand.',
    Icon: Network,
    accent: 'neon',
    items: [
      { name: 'REST APIs', Icon: Send, desc: 'Designing clear, predictable endpoints.' },
      { name: 'Swagger UI', Icon: FileText, desc: 'Interactive documentation for APIs.' },
      { name: 'OpenAPI', Icon: FileText, desc: 'A standard way to describe API behaviour.' },
      { name: 'Postman', Icon: Send, desc: 'Sending requests and inspecting responses.' },
      { name: 'API Testing', Icon: Bug, desc: 'Checking endpoints return the right results.' },
      { name: 'API Documentation', Icon: FileText, desc: 'Explaining endpoints so others can use them.' },
    ],
  },
  {
    id: 'deployment',
    title: 'Deployment & Version Control',
    tagline: 'Tracking changes and putting apps online.',
    Icon: Cloud,
    accent: 'electric',
    items: [
      { name: 'Vercel', Icon: Cloud, desc: 'Hosting and deploying front-end applications.' },
      { name: 'Render', Icon: Cloud, desc: 'Hosting and deploying back-end services.' },
      { name: 'Git', Icon: GitBranch, desc: 'Tracking changes and working in branches.' },
      { name: 'GitHub', Icon: Package, desc: 'Storing code online and collaborating.' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Environment & Tools',
    tagline: 'Where the building and debugging happens.',
    Icon: Wrench,
    accent: 'neon',
    items: [
      { name: 'Visual Studio Code', Icon: Terminal, desc: 'Writing, organising and running code.' },
      { name: 'Chrome DevTools', Icon: Search, desc: 'Inspecting pages, debugging and testing responsiveness.' },
    ],
  },
]

const accents = {
  electric: {
    text: 'text-electric',
    pill: 'hover:border-electric/60 hover:text-white',
    card: 'hover:border-electric/50 hover:shadow-[0_0_30px_rgba(47,107,255,0.18)]',
  },
  neon: {
    text: 'text-neon',
    pill: 'hover:border-neon/60 hover:text-white',
    card: 'hover:border-neon/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]',
  },
}

function Skills() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full bg-electric/15 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 right-0 h-96 w-96 rounded-full bg-neon/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
          SKILLS
        </p>
        <h1 className="font-display text-4xl leading-tight font-bold md:text-5xl">
          My{' '}
          <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
            Technical Skills
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Technologies and tools I use to design, develop, and build digital
          experiences.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-muted/80">
          These come from the different applications I have developed. Not every
          tool was used in every project.
        </p>

        {/* Category quick links */}
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map(({ id, title, Icon, accent }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted transition duration-300 ${accents[accent].pill}`}
            >
              <Icon size={16} className={accents[accent].text} />
              {title}
            </a>
          ))}
        </div>

        {/* Categories */}
        <div className="mt-16 space-y-20">
          {categories.map(({ id, title, tagline, Icon, accent, items }) => (
            <div key={id} id={id} className="scroll-mt-28">
              <div className="mb-6 flex items-center gap-4">
                <div className="inline-flex rounded-xl bg-gradient-to-br from-electric to-neon p-3">
                  <Icon size={24} />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{title}</h2>
                  <p className="text-sm text-muted">{tagline}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map(({ name, desc, Icon: ItemIcon }) => (
                  <div
                    key={name}
                    className={`group rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 ${accents[accent].card}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-ink/70 p-2">
                        <ItemIcon size={20} className={accents[accent].text} />
                      </div>
                      <h3 className="font-display font-semibold">{name}</h3>
                    </div>
                    <p className="mt-3 text-sm text-muted">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap gap-4">
          <Button href="/projects">See My Projects</Button>
          <Button href="/contact" variant="outline">
            Let&apos;s Work Together
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Skills