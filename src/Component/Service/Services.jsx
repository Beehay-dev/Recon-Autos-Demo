import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCar, faRotate, faUserTie, faCreditCard, faMagnifyingGlassChart, faKey, faTruckFast, faArrowRight } from '@fortawesome/free-solid-svg-icons'
import './services.css'

const services = [
  {
    num: '01',
    icon: faCar,
    name: 'Car Sales',
    tagline: 'New, foreign & locally used vehicles',
    desc: 'Browse a curated inventory of new and pre-owned vehicles from top global brands. Every car is inspected, verified, and priced transparently. Find your next car with complete confidence.',
    cta: 'Get Started',
  },
  {
    num: '02',
    icon: faRotate,
    name: 'Car Swap',
    tagline: 'Trade in. Drive out. Same day.',
    desc: 'Ready for an upgrade? Trade in your current vehicle and drive out in a new one the same day. Fair market value guaranteed — any make, any model accepted, zero complications.',
    cta: 'Start a Swap',
  },
  {
    num: '03',
    icon: faUserTie,
    name: 'Sales Advisor',
    tagline: 'Expert guidance, zero pressure',
    desc: 'Not sure what to buy? Our dedicated advisors assess your budget, lifestyle and goals — then find the vehicle that matches you perfectly. One-on-one, honest, and thorough.',
    cta: 'Book a Session',
  },
  {
    num: '04',
    icon: faCreditCard,
    name: 'Car Financing',
    tagline: 'Flexible plans, fast approval',
    desc: 'Drive away today and spread payments comfortably. Competitive rates, approval in 24–48 hours, and zero hidden charges. We work with leading lenders to get you the best deal.',
    cta: 'Explore Plans',
  },
  {
    num: '05',
    icon: faMagnifyingGlassChart,
    name: 'Car Evaluation',
    tagline: 'Know exactly what your car is worth',
    desc: 'Professional, certified evaluation of your vehicle\'s true market value. We come to you — same-day report, no guesswork, fully documented for sales, insurance, or financing.',
    cta: 'Book Evaluation',
  },
  {
    num: '06',
    icon: faKey,
    name: 'Rentals',
    tagline: 'Premium fleet, daily to monthly',
    desc: 'Luxury, economy, or with a chauffeur — for personal and corporate use. Our premium fleet is available daily, weekly, or monthly with full insurance and 24/7 support.',
    cta: 'View Fleet',
  },
  {
    num: '07',
    icon: faTruckFast,
    name: 'Logistics',
    tagline: 'Nationwide & cross-border delivery',
    desc: 'Vehicle shipping and cargo logistics done right. Real-time tracking, full insurance, and guaranteed precision on every delivery — nationwide and cross-border.',
    cta: 'Get a Quote',
  },
]

function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="services" id="services">

      {/* Header */}
      <div className="services-header">
        <div className="services-header-left">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">What We Offer</span>
          </div>
          <h2 className="services-title">
            Our <span className="services-title--red">Services</span>
          </h2>
          <p className="services-sub">
            Seven specialised services — every stage of your automotive journey covered under one trusted name.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="services-body">

        {/* Left — Service List */}
        <ul className="services-list">
          {services.map((s, i) => (
            <li
              key={i}
              className={`services-list-item ${active === i ? 'active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="list-num">{s.num}</span>
              <span className="list-name">{s.name}</span>
              <FontAwesomeIcon icon={s.icon} className="list-arrow" />
            </li>
          ))}
        </ul>

        {/* Right — Active Detail */}
        <div className="services-detail" key={active}>
          <div className="detail-icon-wrap">
            <FontAwesomeIcon icon={services[active].icon} className="detail-icon" />
          </div>
          <p className="detail-num">{services[active].num}</p>
          <h3 className="detail-name">{services[active].name}</h3>
          <p className="detail-tagline">{services[active].tagline}</p>
          <p className="detail-desc">{services[active].desc}</p>
          <a href="#contact" className="detail-cta">
            {services[active].cta} <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Services