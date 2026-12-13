import {
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  MessageCircle,
  Send,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router';
import { site } from '../../constants/site';
import { Magnetic } from '../Magnetic/Magnetic';
import { Reveal } from '../Reveal/Reveal';

const footerLinks = [
  { label: 'About the village', to: '/about-village' },
  { label: 'History & heritage', to: '/history' },
  { label: 'Tourism', to: '/tourism' },
  { label: 'Culture & traditions', to: '/culture' },
  { label: 'News & updates', to: '/news-updates' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Farmers Corner', to: '/farmers-corner' },
  { label: 'Community projects', to: '/projects' },
  { label: 'Grama Bharathi', to: '/grama-bharathi' },
  { label: 'RRR land acquisition update', to: '/events#rrr-nalgonda' },
  { label: 'NRI contributions', to: '/nri-contributions' },
  { label: 'Frequently asked questions', to: '/faq' },
];

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: Facebook },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: Instagram },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: Youtube },
  { label: 'WhatsApp', href: 'https://www.whatsapp.com/', icon: MessageCircle },
  { label: 'Telegram', href: 'https://telegram.org/', icon: Send },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <Reveal>
        <div className="container">
          <div className="site-footer__top">
            <div className="site-footer__intro">
              <Link className="footer-brand" to="/">
                Marriguda<span>Stay a little longer.</span>
              </Link>
              <p>{site.description}</p>
              <a
                className="footer-location"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={17} aria-hidden="true" />
                {site.address}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div>
              <p className="footer-heading">Discover</p>
              <ul className="footer-links">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="site-footer__connect">
              <p className="footer-heading">Come say hello</p>
              <p>Questions about visiting or getting involved? We’d love to hear from you.</p>
              <Magnetic>
                <Link to="/contact" className="footer-contact">
                  Get in touch <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
              <nav className="footer-socials" aria-label="Follow Marriguda">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    className="footer-social"
                    href={href}
                    key={label}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Follow Marriguda on ${label}`}
                    title={label}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
          </div>
          <div className="site-footer__bottom">
            <p>© {year} Marriguda Village</p>
            <div>
              <Link to="/contact">Contact</Link>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
