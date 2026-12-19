import { ChevronDown, MousePointer2, Settings, Sparkles } from 'lucide-react'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const chips = [
  { label: '</>', className: 'top-2 -right-2', delay: '0s' },
  { label: 'CSS', className: 'bottom-10 -right-6', delay: '1.2s' },
  { label: 'JS', className: 'top-1/3 -left-6', delay: '2.4s' },
  { label: 'React', className: 'bottom-4 left-0', delay: '3.6s' },
  { label: '{ }', className: '-top-2 left-10', delay: '4.8s' },
]

function Home() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-40 pb-24 md:pt-48"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-20 -left-20 h-96 w-96 rounded-full bg-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-neon/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        {/* Text side */}
        <div>
          <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
            WEB DESIGNER &amp; FULL-STACK APPLICATION DEVELOPER
          </p>
          <h1 className="font-display text-4xl leading-tight font-bold md:text-6xl">
            Turning Ideas Into{' '}
            <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
              Digital Experiences.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-muted">
            I&apos;m passionate about web design and application development,
            specialising in front-end and back-end development. I enjoy
            transforming ideas into modern, responsive and functional digital
            solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
  <Button href="/projects">Explore My Work</Button>
  <Button href="/contact" variant="outline">
    Let&apos;s Work Together
  </Button>
</div>

          <Link
  to="/about"
  aria-label="Go to About page"
  className="mt-12 inline-flex h-14 w-14 items-center justify-center rounded-full bg-electric transition hover:shadow-[0_0_25px_rgba(47,107,255,0.6)]"
>
  <ChevronDown size={26} className="animate-float" />
</Link>
        </div>

        {/* Portrait side */}
        <div className="relative mx-auto w-72 sm:w-80 md:w-96">
          {/* Glow behind the circle */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-electric to-neon opacity-60 blur-2xl" />

          {/* Circle portrait */}
          <div className="relative aspect-square overflow-hidden rounded-full border-4 border-neon/40 bg-gradient-to-br from-electric to-neon">
            <img
              src="/images/virginie.jpg"
              alt="Virginie Musau"
              className="h-full w-full scale-[2] object-cover"
              style={{ objectPosition: '38% 30%', transformOrigin: '38% 30%' }}
            />
          </div>

          {/* Floating code chips */}
          {chips.map(({ label, className, delay }) => (
            <div
              key={label}
              className={`animate-float absolute rounded-xl border border-white/15 bg-ink/85 px-3 py-2 font-mono text-sm font-semibold text-white backdrop-blur ${className}`}
              style={{ animationDelay: delay }}
            >
              {label}
            </div>
          ))}

          {/* Floating symbols */}
          <MousePointer2
            size={26}
            className="animate-float absolute top-1/2 -right-8 text-white"
            style={{ animationDelay: '1.8s' }}
          />
          <Settings
            size={28}
            className="animate-float absolute -bottom-4 right-1/4 text-neon"
            style={{ animationDelay: '3s' }}
          />
          <Sparkles
            size={26}
            className="animate-float absolute top-8 -left-4 text-electric"
            style={{ animationDelay: '4.2s' }}
          />
        </div>
      </div>
    </section>
  )
}

export default Home