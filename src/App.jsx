import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import Reg from './Reg'

function App() {
  return (
    <Router>
      <div className="app-header">
        <h1>Welcome to the Registration App</h1>
        <nav>
          <Link to="/">Home</Link> |
          <Link to="/reg"> Register</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/h" element={<Home />} />
        <Route path="/reg" element={<Reg />} />
      </Routes>
    </Router>
  )
}

export default App
