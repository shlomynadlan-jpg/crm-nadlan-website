import { SOCIAL } from '@/lib/social'

// Vertical social bar pinned to the left edge, on every page (WhatsApp float sits bottom-left below it)
export default function SocialFloat() {
  return (
    <nav aria-label="שלומי לימור ברשתות החברתיות" className="social-float">
      <ul>
        {SOCIAL.map(s => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} – שלומי לימור (נפתח בחלון חדש)`} style={{ background: s.bg }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
