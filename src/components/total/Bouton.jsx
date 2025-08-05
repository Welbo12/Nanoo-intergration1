import React from 'react'

const Bouton = ({ onClick, type = 'button', label }) => {
  return (
    <button
      onClick={onClick}
      type={type}
      style={{
        backgroundColor: '#4C5CF4',   // Couleur bleue
        color: 'white',               // Texte blanc
        padding: '12px 30px',         // Espace intérieur
        borderRadius: '6px',          // Bords arrondis
        border: 'none',               // Pas de bordure
        cursor: 'pointer',            // Curseur main
        fontSize: '14px',             // Taille texte
        width: '100%',                // Largeur 100%
        textAlign: 'center'           // Texte centré
      }}
    >
      {label}
    </button>
  )
}

export default Bouton
