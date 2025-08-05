import React from 'react'
import { useState } from 'react'
import Text from './total/Text'
import Formulaire from './total/Formulaire'
import { useNavigate } from 'react-router-dom'
import Bouton from './total/Bouton'
import Header from './total/Header'
import Case from './total/Case'
import Footer from './total/Footer'

// import mo from '../assets/mo.png'   
import Separateur from './total/Separateur'
import Clicable from './total/Clicable'
import Passformulaire from './total/Passformulaire'

const Signup = () => {
  const [Formdata, setFormdata] = useState({
    email: '',
    password: '',
    firstname: '',
    lastname: '',
  })
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormdata({
      ...Formdata,
      [name]: value
    })
  }
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(Formdata)
  }

  return (
    <div className="CL">
      <div className="vert">

        <div className="bleu">
          <div className="jaune">
            <Text type=<h1>Sign up</h1> />
            <Text type="Let get you all set up you can access your personnal account " />
            <form onSubmit={handleSubmit}>
              <div className="form-row">

                <Formulaire
                  label="Firstname"
                  name="Firstname"
                  type="text"
                  placeholder="Entrez votre prénom"
                  value={Formdata.firstname}
                  onChange={handleChange}

                />
                <Formulaire
                  label="Lastname"
                  name="Lastname"
                  type="text"
                  placeholder="Entrez votre nom"
                  value={Formdata.lastname}
                  onChange={handleChange} />
              </div>
              <div className="form-row">
                <Formulaire
                  label="Email"
                  name="Email"
                  type="Email"
                  placeholder="afi@gmail.com"
                  value={Formdata.email}
                  onChange={handleChange} />
                <Formulaire
                  label="Phone number"
                  name="phone"
                  type="text"
                  placeholder="90567848"
                  value={Formdata.phone}
                  onChange={handleChange} />
              </div>

              <Passformulaire
                label="Password"
                name="Password"
                type="Password"
                placeholder="Entrez votre mot de passe"
                value={Formdata.password}
                onChange={handleChange} />
              <Passformulaire
                label="Password confirmation"
                name="PasswordConfirmation"
                type="Password"
                placeholder="Confirmez votre mot de passe"
                value={Formdata.passwordConfirmation}
                onChange={handleChange} />

              <div>

                <p>
                  <Case
                    type={<>I agree to the <span style={{ color: 'red' }}>terms</span> and <span style={{ color: 'red' }}> privacy policy </span> </>} style={{ marginBottom: '10px' }} /></p>


              </div>
              <Bouton type="submit" label="Create account" onClick={handleSubmit} />
              <p style={{ textAlign: 'center' }}> Already have an account? <Clicable text="Login" onClick={() => navigate('/J')} /></p>

              <Separateur text="or sign in with" />

              <Footer />

            </form>
          </div>

        </div>
      </div>
    </div>



  )
}

export default Signup