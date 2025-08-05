import React from 'react'

const Passformulaire=({ label, type = "password", placeholder, value, name, onChange , }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '16px' }}>
      <label
        htmlFor={name}
        style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }} >{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          padding: '8px ', border: '1px solid #79787E', borderRadius: '4px',fontSize: '16px',color: '#374151', outline: 'none',
}}
       
      />
    </div>
  );
};


export default Passformulaire