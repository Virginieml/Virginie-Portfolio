import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

const EMAIL = 'virginie.lutonde@gmail.com'

const links = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold tracking-widest">
            VIRGINIE <span className="text-neon">MUSAU</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Web designer and full-stack application developer turning ideas
            into modern, responsive and functional digital experiences.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold tracking-widest text-electric">
            PAGES
          </p>
          <ul className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold tracking-widest text-electric">
            CONTACT
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-white"
          >
            <Mail size={16} className="text-neon" />
            <span className="break-all">{EMAIL}</span>
          </a>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs text-muted/80">
        &copy; {new Date().getFullYear()} Virginie Musau. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer