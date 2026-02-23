import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'

function App() {
  return (
    <>
      <Header />
      <Router>
        <Navbar /> 
        
        <Routes>
          <Route path="/" element={
            <>
              <Home />
              <Footer />
            </> } />
          <Route path="/about" element={<About /> } />
          <Route path="/contact" element={<Contact /> } />
        </Routes> 
      </Router>
    </>
  )
}

export default App

