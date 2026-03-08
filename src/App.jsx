import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'
import Login from './Pages/Login.jsx'

function App() {
  return (
    <>
  
      <Router>
        <Navbar /> 
        
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <Home />
              <Footer />
            </> } />
          <Route path="/about" element={<About /> } />
          <Route path="/contact" element={<Contact /> } />
          <Route path="/login" element={<Login /> } />
        </Routes> 
      </Router>
    </>
  )
}

export default App

