import { site } from '../config/site'

export function Footer() {
  const { email, phone, website } = site.contact
  return (
    <footer className="footer" id="contact">
      <div className="wrap footer-inner">
        <h2>Talk with the founders.</h2>
        <div className="actions">
          <a className="button" href={`mailto:${email}`}>Email the founders</a>
          <a className="button button-onDark" href={`tel:${phone.replace(/-/g, '')}`}>Call {phone}</a>
        </div>
        <p className="footer-fine">
          {site.product} by {site.company}. {email}. <a href={website}>{website.replace('https://', '')}</a>
        </p>
      </div>
    </footer>
  )
}
