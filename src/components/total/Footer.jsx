import React from 'react'
import facebook from '../../assets/i/facebook.png'
import google from '../../assets/i/google.png'
import apple from '../../assets/i/apple.png'
const Footer = () => {
  const icons = [
    { src: facebook, alt: 'Facebook' },
    { src: google, alt: 'Google' },
    { src: apple, alt: 'Apple' },
  ];

  
   return (
    <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '20px' }}>
      {icons.map((icon, index) => (
        <button
          key={index}
          style={{
            border: '1px solid #515EDF',
            borderRadius: '4px',
            padding: '4px 60px',
            backgroundColor: '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '90px',
            height: '40px',
            
          }}
        >
          <img src={icon.src} alt={icon.alt} style={{ width: '20px', height: '20px' }} />
        </button>
      ))}
    </div>
  );
};

export default Footer