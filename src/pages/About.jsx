import { Monitor, Server, Database, Palette } from 'lucide-react'
import Button from '../components/Button'

const focus = [
  {
    Icon: Monitor,
    title: 'Front-End Development',
    text: 'I build responsive, interactive interfaces with HTML5, CSS3, JavaScript and React, with clean layouts that feel good on every screen size.',
  },
  {
    Icon: Server,
    title: 'Back-End & APIs',
    text: 'I create server logic with Node.js and Express, design REST APIs, and document them with Swagger so they are easy to understand and test.',
  },
  {
    Icon: Database,
    title: 'Databases & Data',
    text: 'I connect applications to Firebase and Firestore to store, retrieve and manage real data, from user information to orders, books and events.',
  },
  {
    Icon: Palette,
    title: 'UI/UX Design',
    text: 'I care about how a product feels. Clear navigation, good spacing and thoughtful details turn a working page into an enjoyable experience.',
  },
]

const crud = [
  { label: 'Create', hint: 'add new records' },
  { label: 'Read', hint: 'fetch and display data' },
  { label: 'Update', hint: 'edit existing records' },
  { label: 'Delete', hint: 'remove records safely' },
]

function About() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-neon/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
          ABOUT ME
        </p>
        <h1 className="font-display max-w-3xl text-4xl leading-tight font-bold md:text-5xl">
          I design it, I build it, I connect it to{' '}
          <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
            real data.
          </span>
        </h1>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <p className="text-muted">
            I&apos;m Virginie, a web designer and full-stack application
            developer based in Kigali, Rwanda. I&apos;m passionate about turning
            an idea into something people can actually use, from the first
            sketch of the interface to the database that powers it.
          </p>
          <p className="text-muted">
            I enjoy working on both sides of an application. On the front end I
            shape what users see and touch. On the back end I build the APIs and
            data logic behind it, including full CRUD functionality, so that
            everything on screen is connected to something real.
          </p>
        </div>

        {/* CRUD strip */}
        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold">
            Applications are built on CRUD
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {crud.map(({ label, hint }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-neon/50"
              >
                <p className="font-mono text-lg font-semibold text-electric">
                  {label}
                </p>
                <p className="mt-1 text-sm text-muted">{hint}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What I work with */}
        <h2 className="font-display mt-16 text-xl font-semibold">
          What I love working on
        </h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {focus.map(({ Icon, title, text }) => (
            <div
              key={title}
              className="rounded-3xl border border-white/10 bg-white/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(47,107,255,0.15)]"
            >
              <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-electric to-neon p-3">
                <Icon size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/projects">See My Projects</Button>
          <Button href="/contact" variant="outline">
            Let&apos;s Work Together
          </Button>
        </div>
      </div>
    </section>
  )
}

export default About