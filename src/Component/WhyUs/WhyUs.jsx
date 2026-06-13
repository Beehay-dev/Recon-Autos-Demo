import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldHalved,
  faHandshake,
  faGaugeHigh,
  faCircleCheck,
  faStar,
  faUsers,
} from '@fortawesome/free-solid-svg-icons'
import './whyUs.css'

const stats = [
  { value: '500+', label: 'Cars Sold' },
  { value: '12+',  label: 'Top Brands' },
  { value: '98%',  label: 'Client Satisfaction' },
  { value: '7',    label: 'Services Offered' },
]

const reasons = [
  {
    icon: faShieldHalved,
    title: 'Trusted & Verified',
    desc: 'Every vehicle in our inventory is thoroughly inspected and verified before it reaches you. No surprises, no hidden defects.',
  },
  {
    icon: faHandshake,
    title: 'Transparent Dealings',
    desc: 'We believe in honest pricing and clear terms. What you see is what you get — no hidden charges, ever.',
  },
  {
    icon: faGaugeHigh,
    title: 'Fast Turnaround',
    desc: 'From financing approval to car swap — we move fast. Most transactions are completed within 24–48 hours.',
  },
  {
    icon: faCircleCheck,
    title: 'End-to-End Support',
    desc: 'We don\'t disappear after the sale. Our team stays with you through financing, documentation, and delivery.',
  },
  {
    icon: faStar,
    title: 'Premium Experience',
    desc: 'Whether you\'re buying your first car or your fifth, expect a white-glove experience tailored to your needs.',
  },
  {
    icon: faUsers,
    title: 'Built on Relationships',
    desc: 'Over 80% of our clients return or refer someone. We\'re not just selling cars — we\'re building lifelong trust.',
  },
]

function WhyUs() {
  return (
    <section className="whyus" id="why-us">

      {/* Left — Stats + Header */}
      <div className="whyus-left">
        <div className="section-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">Why Choose Us</span>
        </div>
        <h2 className="whyus-title">
          The Reconnaissance <span className="whyus-title--red">Advantage</span>
        </h2>
        <p className="whyus-sub">
          We're not just another car dealer. We're a full-service automotive partner — built on trust, speed, and an obsession with getting it right.
        </p>

        {/* Stats Grid */}
        <div className="whyus-stats">
          {stats.map((s, i) => (
            <div className="whyus-stat" key={i}>
              <span className="whyus-stat-value">{s.value}</span>
              <span className="whyus-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right — Reasons Grid */}
      <div className="whyus-right">
        {reasons.map((r, i) => (
          <div className="reason-card" key={i}>
            <div className="reason-icon-wrap">
              <FontAwesomeIcon icon={r.icon} className="reason-icon" />
            </div>
            <div className="reason-body">
              <h4 className="reason-title">{r.title}</h4>
              <p className="reason-desc">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}

export default WhyUs