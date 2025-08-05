import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Footer from './components/total/Footer'
import Header from './components/total/Header'
import Index from './components/Index'
import Bouton from './components/total/Bouton'
import Formulaire from './components/total/Formulaire'
import Case from './components/total/Case'
import Signup from './components/Signup'
import Premier from './pages/Premier'
import Deuxieme from "./pages/Deuxieme"



  

function App() {
  return (
    <Router>
      <Routes>
        <Route path="Header" element={<Header />} />
        <Route path="/Premier" element={<Premier />} />
        <Route path="/" element={<Deuxieme />} />

      </Routes>
    </Router>
  )
}



export default App