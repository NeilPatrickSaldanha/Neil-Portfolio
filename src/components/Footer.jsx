import { footer, contact } from '../data/content';
import { GitHub, LinkedIn, Mail } from '../lib/icons';
import './Footer.css';

const social = (label) => contact.socials.find((s) => s.label === label)?.href;

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p className="footer__copy counter">{footer.copyright}</p>
        <div className="footer__icons">
          <a href={social('GitHub')} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHub /></a>
          <a href={social('LinkedIn')} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedIn /></a>
          <a href={`mailto:${contact.email}`} aria-label="Email"><Mail /></a>
        </div>
      </div>
    </footer>
  );
}
