import React from 'react'
import './brands.css'

// SVG logos for each brand
const brands = [
  {
    name: 'Toyota',
    logo: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="50" rx="30" ry="19" stroke="currentColor" strokeWidth="5" fill="none"/>
        <ellipse cx="50" cy="50" rx="12" ry="19" stroke="currentColor" strokeWidth="5" fill="none"/>
        <ellipse cx="50" cy="28" rx="19" ry="8" stroke="currentColor" strokeWidth="5" fill="none"/>
      </svg>
    )
  },
  {
    name: 'BMW',
    logo: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="5"/>
        <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="3"/>
        <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" strokeWidth="3"/>
        <line x1="8" y1="50" x2="92" y2="50" stroke="currentColor" strokeWidth="3"/>
      </svg>
    )
  },
  {
    name: 'Honda',
    logo: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="80" height="80" rx="4" stroke="currentColor" strokeWidth="5"/>
        <text x="50" y="68" textAnchor="middle" fontSize="52" fontWeight="bold" fontFamily="serif" fill="currentColor">H</text>
      </svg>
    )
  },
  {
    name: 'Audi',
    logo: (
      <svg viewBox="0 0 160 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="30" r="22" stroke="currentColor" strokeWidth="5"/>
        <circle cx="55" cy="30" r="22" stroke="currentColor" strokeWidth="5"/>
        <circle cx="90" cy="30" r="22" stroke="currentColor" strokeWidth="5"/>
        <circle cx="125" cy="30" r="22" stroke="currentColor" strokeWidth="5"/>
      </svg>
    )
  },
  {
    name: 'Lexus',
    logo: (
      <svg viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="50" y="46" textAnchor="middle" fontSize="38" fontWeight="300" fontFamily="serif" letterSpacing="6" fill="currentColor">LEXUS</text>
      </svg>
    )
  },
  {
    name: 'Mercedes',
    logo: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="5"/>
        <line x1="50" y1="8" x2="50" y2="50" stroke="currentColor" strokeWidth="4"/>
        <line x1="50" y1="50" x2="13" y2="72" stroke="currentColor" strokeWidth="4"/>
        <line x1="50" y1="50" x2="87" y2="72" stroke="currentColor" strokeWidth="4"/>
      </svg>
    )
  },
]

function Brands() {
  // Duplicate for seamless loop
  const track = [...brands, ...brands, ...brands]

  return (
    <section className="brands">
      <div className="brands-marquee">
        <div className="brands-track">
          {track.map((brand, i) => (
            <div className="brand-item" key={i}>
              <div className="brand-icon">{brand.logo}</div>
              <span className="brand-name">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Brands