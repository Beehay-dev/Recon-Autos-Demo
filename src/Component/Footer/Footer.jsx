import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faInstagram,
  faXTwitter,
  faFacebookF,
  faWhatsapp,
  faLinkedinIn,
  faGithub,
} from '@fortawesome/free-brands-svg-icons'
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from '@fortawesome/free-solid-svg-icons'
import logo from '../../assets/logo.png'
import './footer.css'

const navLinks = [
  { label: 'Services',      href: '#services' },
  { label: 'Recon Advisor', href: '#advisor'  },
  { label: 'Why Us',        href: '#why-us'   },
  { label: 'Contact',       href: '#contact'  },
]

const socials = [
  { icon: faInstagram,  href: '#', label: 'Instagram' },
  { icon: faFacebookF,  href: '#', label: 'Facebook'  },
  { icon: faWhatsapp,   href: '#', label: 'WhatsApp'  },
]

const contactInfo = [
  { icon: faLocationDot, value: '10 Tijani Bello St, Ojodu, 101233, Lagos' },
  { icon: faPhone,       value: '+234 [Your Number]'                        },
  { icon: faEnvelope,    value: 'hello@reconnaissanceautos.com'             },
  { icon: faClock,       value: 'Mon – Sat · 8:00am – 7:00pm'              },
]

function Footer() {
  return (
    <footer className="footer">

      {/* ── TOP ── */}
      <div className="footer-top">

        {/* Brand */}
        <div className="footer-brand">
          <img src={logo} alt="Reconnaissance Autos" className="footer-logo" />
          <p className="footer-drive">Drive The Difference</p>
          <p className="footer-tagline">
            Nigeria's premier end-to-end automotive partner — built on trust, speed, and precision.
          </p>
        </div>

        {/* Nav */}
        <nav className="footer-nav">
          <p className="footer-col-title">Navigation</p>
          <ul className="footer-nav-links">
            {navLinks.map((link, i) => (
              <li key={i}>
                <a href={link.href} className="footer-nav-link">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="footer-contact-col">
          <p className="footer-col-title">Contact</p>
          <ul className="footer-contact-list">
            {contactInfo.map((item, i) => (
              <li key={i} className="footer-contact-item">
                <span className="footer-contact-icon">
                  <FontAwesomeIcon icon={item.icon} />
                </span>
                <span className="footer-contact-val">{item.value}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials */}
        <div className="footer-socials-col">
          <p className="footer-col-title">Follow Us</p>
          <div className="footer-socials">
            {socials.map((s, i) => (
              <a
                key={i}
                href={s.href}
                className="footer-social-btn"
                aria-label={s.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FontAwesomeIcon icon={s.icon} />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* ── DIVIDER ── */}
      <div className="footer-divider" />

      {/* ── BOTTOM — Dev Credit ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Reconnaissance Autos. All rights reserved.
        </p>
        <div className="footer-dev">
          <span className="footer-dev-text">Designed &amp; Developed by</span>
          <span className="footer-dev-name">Alao Breakthrough</span>
          <span className="footer-dev-sep">·</span>
          <span className="footer-dev-role">Web Developer</span>
          <span className="footer-dev-sep">·</span>
          <a href="https://my-portfolio-beehay-devs-projects.vercel.app/" className="footer-dev-link" target="_blank" rel="noopener noreferrer">
            Portfolio
          </a>
          <span className="footer-dev-sep">·</span>
          <a href="https://github.com/Beehay-dev" className="footer-dev-link" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} /> GitHub
          </a>
        </div>
      </div>

    </footer>
  )
}

export default Footer
