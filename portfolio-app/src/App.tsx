import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './styles.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import { initScrollReveal } from './utils/scrollReveal'

function App() {
  useEffect(() => {
    initScrollReveal()
  }, [])

  return (
    <Router>
      <div className="App">
        <Header />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

