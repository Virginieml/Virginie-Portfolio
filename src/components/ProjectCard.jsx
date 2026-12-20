import { useState } from 'react'
import { ExternalLink, Monitor, Wrench } from 'lucide-react'

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const { name, description, image, liveUrl, host, tech = [], inDevelopment } = project

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-electric/50 hover:shadow-[0_0_30px_rgba(47,107,255,0.18)]">
      {/* Screenshot */}
      <div className="relative aspect-video overflow-hidden bg-ink">
        {imageFailed ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <Monitor size={32} />
            <span className="text-sm">Screenshot coming soon</span>
          </div>
        ) : (
          <img
            src={image}
            alt={`${name} screenshot`}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        )}
        {inDevelopment && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-neon px-3 py-1 text-xs font-semibold">
            <Wrench size={12} /> In development
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold">{name}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">
            Hosted on {host}
          </span>
          {tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs text-white"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-neon px-5 py-2 text-sm font-semibold transition duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]"
          >
            View Project <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard