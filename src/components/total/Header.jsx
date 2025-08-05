import React from 'react'
import image from '../../assets/i/image.png' 
import "../../styles/stylepageprincipale/page1.css";
import '../../styles/head.css';

const Header = ({ className }) => {
  return (
    <header>
      <div>
        <img 
          src={image} 
          alt="Logo"
          className={className} 
        />
      </div>
    </header>
  )
}

export default Header;