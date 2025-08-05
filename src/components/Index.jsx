import React from 'react'
import { useState } from 'react'
import Text from './total/Text'
import Formulaire from './total/Formulaire'
import { useNavigate } from 'react-router-dom'
import Bouton from './total/Bouton'
import Header from './total/Header'
import Case from './total/Case'
import Footer from './total/Footer'


// import ma from '../assets/ma.png'   
import { Link } from 'react-router-dom'
import Signup from './Signup'
import Clicable from './total/Clicable'
import '../styles/head.css'
import Separateur from './total/Separateur'
import Passformulaire from './total/Passformulaire'

const Index = () => {
  const [Formdata, setFormdata] = useState({
    email: '',
    password: ''
  })
  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormdata({
      ...Formdata,
      [name]: value
    })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(Formdata)
  }
  return (
    <div className="vert">

      <div className="bleu">
        <div className="jaune">
          <Text type=<h1>Login</h1> />
          <Text type="Login to access your travelwise account" />
          <form onSubmit={handleSubmit}>
            <Passformulaire
              label="Email"
              name="Email"
              type="EmailText"
              placeholder="afi@gmail.com"
              value={Formdata.email}
              onChange={handleChange}

            />
            <Passformulaire
              label="Password"
              name="Password"
              type="Password"
              placeholder="Entrez votre mot de passe"
              value={Formdata.password}
              onChange={handleChange} className="formulaire" />
            <div className="rose">
              <Case type="Remember me" />
              <Clicable text="Forgot password" onClick={() => navigate('/K')} />
            </div>
            <Bouton type="submit" label="Login" onClick={handleSubmit} />
            <p style={{ textAlign: 'center' }}> Don't have an account? <Clicable text="Sign up" onClick={() => navigate('/Premier')} /></p>
            <Separateur text="or sign in with" />
            <Footer />
          </form>
        </div>


      </div>

    </div>
  )
}

export default Index
