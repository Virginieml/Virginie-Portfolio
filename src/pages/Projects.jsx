import ProjectCard from '../components/ProjectCard'
import Button from '../components/Button'

const projects = [
  {
    name: 'Event Management System',
    description:
      'An events app where visitors can browse upcoming Kigali events with their date, venue and available seats, and book a ticket. It includes sign up, login and dashboard pages, and a button for adding a new event.',
    image: '/images/event-system.png',
    liveUrl: 'https://event-management-frontend-txla.onrender.com/',
    host: 'Render',
    tech: ['Firebase Firestore'],
  },
  {
    name: 'Library Management System (LibraSpace)',
    description:
      'A digital library where books are listed with their author, genre and page count, and marked Available or Not Available. Librarians can view the collection and register new books.',
    image: '/images/libraspace.png',
    liveUrl: 'https://library-system-frontend-6uik.onrender.com/',
    host: 'Render',
    tech: ['Firebase Firestore'],
  },
  {
    name: 'Kigali Active',
    description:
      'A platform built to promote safe, alcohol-free youth activities in Kigali. It lists upcoming nights such as court basketball, open mic and board games, and explains verified venues and community hosts.',
    image: '/images/kigali-active.png',
    liveUrl: 'https://kigaliactive.vercel.app/',
    host: 'Vercel',
    tech: [],
  },
  {
    name: 'Event Booking Terminal',
    description:
      'A ticket kiosk where an attendee chooses a tier (Standard, VIP or Backstage) and generates a ticket, with a separate page to view attendees.',
    image: '/images/booking-terminal.png',
    liveUrl: 'https://smart-scan-kiosk.vercel.app/',
    host: 'Vercel',
    tech: [],
  },
  {
    name: 'Kigali Kicks MVP Voting',
    description:
      'A football voting app where fans pick their favourite local player for MVP. Each fan gets one vote, and the results page shows a live tally.',
    image: '/images/kigali-kicks.png',
    liveUrl: 'https://kigali-kick.vercel.app/',
    host: 'Vercel',
    tech: [],
  },
  {
    name: 'Tech Hub Visitor Log',
    description:
      'A front-desk check-in system. Visitors sign in with their name and the company they are visiting, and the current visitors list is loaded from Firebase Firestore.',
    image: '/images/visitor-log.png',
    liveUrl: 'https://data-storage-eight.vercel.app/',
    host: 'Vercel',
    tech: ['Firebase Firestore'],
  },
  {
    name: 'E-Moto Battery Check',
    description:
      'A mobile-friendly tool for the Kigali electric motorcycle network. A rider or technician enters a bike ID to check its battery.',
    image: '/images/e-moto.png',
    liveUrl: 'https://moto-mobile-pi.vercel.app/',
    host: 'Vercel',
    tech: [],
  },
  {
    name: 'Kigali Uplink',
    description:
      'A live weather terminal for Kigali that shows temperature, wind and status when you press Fetch Live Data.',
    image: '/images/kigali-uplink.png',
    liveUrl: 'https://kigali-live-data-terminal.vercel.app/',
    host: 'Vercel',
    tech: [],
  },
  {
    name: 'Kigali City Dashboard',
    description:
      'An admin dashboard with an earnings chart, calendar, customers overview, messages and a balance panel, plus navigation for statistics, payments, weather, wallet and settings. It is still in development, and I am adding more pages.',
    image: '/images/dashboard.png',
    liveUrl: 'https://dashboard-virginie4.vercel.app/',
    host: 'Vercel',
    tech: [],
    inDevelopment: true,
  },
]

function Projects() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-neon/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-96 w-96 rounded-full bg-electric/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
          PROJECTS
        </p>
        <h1 className="font-display text-4xl leading-tight font-bold md:text-5xl">
          Apps I&apos;ve{' '}
          <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
            built so far
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Each project below is live, so you can open it and try it yourself.
        </p>
        <p className="mt-2 max-w-2xl text-sm text-muted/80">
          Projects hosted on Render may take up to a minute to wake up the first
          time you open them.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <div className="mt-16 flex flex-wrap gap-4">
          <Button href="/contact">Let&apos;s Work Together</Button>
          <Button href="/skills" variant="outline">
            See My Skills
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Projects