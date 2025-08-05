import React from 'react'

const Case = ({ type= '' }) => {
  return (
   
        <label >
      <input type="checkbox" style={{marginBottom: '10px'}} />
      {type}
      </label>
    
    
  )
}

export default Case