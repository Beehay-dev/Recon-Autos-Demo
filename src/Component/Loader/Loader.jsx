import React, { useEffect, useState } from 'react'
import './loader.css'
import logo from '../../assets/logo.png'

function Loader({ onComplete }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    // Start fade out at 2s, unmount at 2.5s
    const t1 = setTimeout(() => setFading(true), 2000)
    const t2 = setTimeout(() => onComplete?.(), 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onComplete])

  return (
    <div className={`loader ${fading ? 'loader--fade' : ''}`}>
      <div className="loader__content">
        <img src={logo} alt="Reconnaissance Autos" className="loader__logo" />
        <div className="loader__bar">
          <div className="loader__bar-fill" />
        </div>
      </div>
    </div>
  )
}

export default Loader
