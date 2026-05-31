import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/NavBar.css';
const NavBar = () => {
  return (
    <div className="nav">
      <h2 className="title"> 
        Poster Exhibition</h2>
      <div className="pages">
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/posters">Posters</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  )
}
export default NavBar;