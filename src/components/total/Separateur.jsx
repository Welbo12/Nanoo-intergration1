import React from 'react'

const Separateur= ({ text = '' }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #ccc' }} />
      <span style={{ margin: '0 10px', color: '#888' }}>{text}</span>
      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid #ccc' }} />
    </div>
  );
};
export default Separateur