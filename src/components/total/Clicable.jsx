import React from 'react';

const Clicable = ({ text, onClick }) => {
  return (
    <span onClick={onClick}
    style={{
        color: 'red',              // Texte rouge
        cursor: 'pointer',         // Curseur main
        display: 'inline-block',
        marginTop: '10px'          // Optionnel : espace autour
      }}>
      {text}
    </span>
  );
};

export default Clicable;