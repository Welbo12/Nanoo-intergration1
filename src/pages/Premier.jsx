import React from 'react'
import '../styles/head.css'
import Signup from '../components/Signup'
import Limag from '../components/Limag'
import ma from '../assets/i/ma.png'
import Header from '../components/total/Header'
import '../styles/stylepageprincipale/page1.css'

const Premier = () => {
  return (
    <div className="premier">
      <div> <Header className="logo2"/> </div>
      <div className='trois'>
        <Limag
          title="Image à gauche"
          text="Voici un texte à droite quand l'image est à gauche."
          imageSrc={ma}
          imagePosition="left"
          className="yu"
        />
        <Signup  className="CL" />
      </div>
    </div>
  )
}

export default Premier