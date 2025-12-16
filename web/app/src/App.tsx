import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/Landing/LandingPage'
import FieldPage from './pages/Field/FieldPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/field" element={<FieldPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
