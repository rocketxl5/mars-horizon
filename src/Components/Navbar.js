import {useRef} from 'react'
import React from 'react'

function Navbar() {
  const navRef = useRef()

  const showNavBar = () => {
    navRef.current.classList.toggle('responsive-nav')
  }
  return (
    <header>
      <h1>My Portfolio</h1>
      <nav ref={navRef}>
        <a href="#">Home</a>
        <a href="#">My Work</a>
        <a href="#">Blog</a>
        <a href="#">About</a>
        <button className="nav-btn nav-close-btn" onClick={showNavBar}>
        <i className="fas fa-times"></i>
      </button>
      </nav>
      <button className="nav-btn" onClick={showNavBar}>
        <i className="fa-solid fa-bars"></i>
      </button>
    </header>
  )
}

export default Navbar