import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Counter from './Counter'
import Students from './Students'
import './App.css'

function App() {

  return (
    <>
    
    <Router>
      <nav>
     <Link to="/students">Add Students</Link>
    </nav>
    
      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/students" element={<Students />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
