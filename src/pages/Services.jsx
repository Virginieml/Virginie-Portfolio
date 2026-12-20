import { Monitor, Server, Layers, Palette, Smartphone, LifeBuoy } from 'lucide-react'
import Button from '../components/Button'

const services = [
  {
    Icon: Monitor,
    title: 'Front-End Development',
    text: 'Interactive, fast and accessible user interfaces built with HTML5, CSS3, JavaScript, React and Tailwind CSS.',
  },
  {
    Icon: Server,
    title: 'Back-End Development',
    text: 'Server logic and REST APIs built with Node.js and Express, with data stored in Firebase and documented with Swagger.',
  },
  {
    Icon: Layers,
    title: 'Full-Stack Application Development',
    text: 'Complete web applications from the screen to the database, with full CRUD functionality and live deployment.',
  },
  {
    Icon: Palette,
    title: 'Professional Website Design',
    text: 'Clean, modern layouts with thoughtful spacing and typography that present your brand clearly and professionally.',
  },
  {
    Icon: Smartphone,
    title: 'Responsive Web Development',
    text: 'Websites that look and work well on phones, tablets and desktop computers.',
  },
  {
    Icon: LifeBuoy,
    title: 'Website Maintenance and Support',
    text: 'Updates, fixes and improvements to keep your website or application running smoothly after launch.',
  },
]

function Services() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full bg-electric/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-neon/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
          SERVICES
        </p>
        <h1 className="font-display text-4xl leading-tight font-bold md:text-5xl">
          How I can{' '}
          <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
            help you
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          From a first idea to a live website or application, here is what I can
          build for you.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-neon/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-electric to-neon p-3">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-r from-electric/10 to-neon/10 p-10 text-center">
          <h2 className="font-display text-2xl font-semibold">
            Have an idea or a project in mind?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Tell me what you would like to build and we can talk about how to
            make it happen.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href="/contact">Let&apos;s Work Together</Button>
            <Button href="/projects" variant="outline">
              See My Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services