import React from 'react'
import './hero.css'
import Navbar from '../Navbar/Navbar'

function Hero() {
  return (
    <section className="hero">

      <Navbar />
      <div className="hero-bg" />

      {/* Dark Overlay */}
      <div className="hero-overlay" />

      {/* Content */}
      <div className="hero-content">

        {/* Eyebrow */}
        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">Your Trusted Auto Partner</span>
        </div>

        {/* Headline */}
        <h1 className="hero-title">
          Drive With <span className="hero-title--red">Confidence.</span>
        </h1>

        {/* Sub-headline */}
        <p className="hero-subtitle">
          Nigeria's Premier Automotive Experience
        </p>

        {/* Body */}
        <p className="hero-body">
          From first-time buyers to seasoned drivers, Reconnaissance Autos delivers 
          end-to-end automotive solutions — buying, swapping, financing, evaluating, 
          and moving vehicles across Nigeria with precision and trust.
        </p>

        {/* Stats */}
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-value">500<span className="stat-plus">+</span></span>
            <span className="stat-label">Cars Sold</span>
          </div>
          <div className="hero-stat">
            <span className="stat-value">12<span className="stat-plus">+</span></span>
            <span className="stat-label">Top Brands</span>
          </div>
          <div className="hero-stat">
            <span className="stat-value">98<span className="stat-plus">%</span></span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
        </div>

        {/* CTAs */}
        <div className="hero-actions">
          <a href="#services" className="btn-primary">Explore Services</a>
          <a href="#contact" className="btn-outline">Talk to an Advisor</a>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll">
        <div className="scroll-line" />
        <span>Scroll</span>
      </div>

    </section>
  )
}

export default Hero