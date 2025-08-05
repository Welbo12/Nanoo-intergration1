import React from 'react'
import '../styles/head.css'
import Index from '../components/Index'
import Limag from '../components/Limag'
import ma from '../assets/i/ma.png'
import Header from '../components/total/Header'
import '../styles/stylepageprincipale/page1.css';


const Deuxieme = () => {

  
  return (
    <div className="premier">
      <div> <Header className="logo"/> </div>
      <div className='trois'>
         <Index />
        <Limag
          title="Image à gauche"
          text="Voici un texte à droite quand l'image est à gauche."
          imageSrc={ma}
          imagePosition="right"
          className="yu"
        />
       
      </div>
    </div>
  )
}

export default Deuxieme