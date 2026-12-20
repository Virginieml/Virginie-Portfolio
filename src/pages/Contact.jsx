import { Mail } from 'lucide-react'

const EMAIL = 'virginie.lutonde@gmail.com'

function Contact() {
  return (
    <section className="relative overflow-hidden px-6 pt-40 pb-24">
      <div className="pointer-events-none absolute -top-20 right-0 h-96 w-96 rounded-full bg-neon/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-20 h-96 w-96 rounded-full bg-electric/15 blur-3xl" />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-semibold tracking-widest text-electric">
          CONTACT
        </p>
        <h1 className="font-display text-4xl leading-tight font-bold md:text-5xl">
          Let&apos;s work{' '}
          <span className="bg-gradient-to-r from-electric to-neon bg-clip-text text-transparent">
            together
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Have a website or application in mind? Send me an email and tell me
          about your idea.
        </p>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-10 transition duration-300 hover:border-neon/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]">
          <div className="mx-auto mb-5 inline-flex rounded-xl bg-gradient-to-br from-electric to-neon p-4">
            <Mail size={28} />
          </div>
          <p className="text-sm text-muted">Email me at</p>
          <p className="font-display mt-1 text-xl font-semibold break-words md:text-2xl">
            {EMAIL}
          </p>
          
        </div>
      </div>
    </section>
  )
}

export default Contact