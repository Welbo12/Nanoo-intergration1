import React from 'react';

const Formulaire = ({ label, type = "text", placeholder, value, name, onChange , className }) => {
  return (
    <div >
      <label
        htmlFor={name} >{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={className}
        style={{
           padding: '8px ', border: '1px solid #79787E', borderRadius: '4px', fontSize: '16px', color: '#374151'
        }}

       
      />
    </div>
  );
};

export default Formulaire;
