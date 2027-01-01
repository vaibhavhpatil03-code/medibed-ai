
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function Home() {
  return <h1>MediBed AI - Home Page</h1>
}

function FindBed() {
  return <h1>Find a Bed</h1>
}

function About() {
  return <h1>About MediBed AI</h1>
}

function HospitalLogin() {
  return <h1>Hospital Login</h1>
}

function AdminLogin() {
  return <h1>Admin Login</h1>
}

function NotFound() {
  return <h1>404 - Page Not Found</h1>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/find-bed" element={<FindBed />} />
        <Route path="/about" element={<About />} />
        <Route path="/hospital/login" element={<HospitalLogin />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
