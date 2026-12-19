import { Link } from 'react-router-dom'

function Button({ children, href, variant = 'primary' }) {
  const base =
    'inline-block rounded-full px-6 py-3 text-sm font-semibold transition duration-300'

  const styles = {
    primary:
      'bg-gradient-to-r from-electric to-neon text-white hover:shadow-[0_0_25px_rgba(168,85,247,0.5)]',
    outline:
      'border border-neon/60 text-white hover:bg-neon/20 hover:border-neon',
  }

  const className = `${base} ${styles[variant]}`

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  )
}

export default Button