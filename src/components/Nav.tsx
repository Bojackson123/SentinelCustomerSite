import { site } from '../config/site'

const links = [
  { href: '#problem', label: 'Problem' },
  { href: '#product', label: 'Product' },
  { href: '#market', label: 'Market' },
  { href: '#model', label: 'Model' },
  { href: '#economics', label: 'Economics' },
  { href: '#ask', label: 'The ask' },
]

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap nav-inner">
        <a className="brand" href="#top">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="6" fill="var(--sewer)" />
            <circle cx="16" cy="16" r="5.5" fill="none" stroke="var(--paper-hi)" strokeWidth="2.5" />
            <circle cx="16" cy="16" r="1.8" fill="var(--paper-hi)" />
          </svg>
          <span>
            {site.product}
            <small>by Sentinel Systems</small>
          </span>
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <a className="button button-small" href="#contact">Contact</a>
      </div>
    </nav>
  )
}
