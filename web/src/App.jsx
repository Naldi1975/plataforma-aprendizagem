import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Selecionar from './pages/Selecionar'
import Login from './pages/Login'
import ProfessorLogin from './pages/ProfessorLogin'
import AlunoLayout from './pages/AlunoLayout'
import ProfessorLayout from './pages/ProfessorLayout'
import About from './pages/About'

function App() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [userType, setUserType] = useState(localStorage.getItem('userType'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      setUser({ token })
    }
    setLoading(false)
  }, [token])

  const handleLogin = (token, userData) => {
    setToken(token)
    setUser(userData)
    setUserType('aluno')
    localStorage.setItem('token', token)
    localStorage.setItem('userType', 'aluno')
  }

  const handleProfessorLogin = (token, userData) => {
    setToken(token)
    setUser(userData)
    setUserType('professor')
    localStorage.setItem('token', token)
    localStorage.setItem('userType', 'professor')
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
    setUserType(null)
    localStorage.removeItem('token')
    localStorage.removeItem('userType')
  }

  if (loading) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>Carregando...</div>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={token ? <Navigate to={userType === 'professor' ? '/professor' : '/aluno'} /> : <Selecionar />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={token ? <Navigate to={userType === 'professor' ? '/professor' : '/aluno'} /> : <Login onLogin={handleLogin} />} />
        <Route path="/admin-login" element={token && userType === 'professor' ? <Navigate to="/professor" /> : <ProfessorLogin onLogin={handleProfessorLogin} />} />
        <Route path="/aluno/*" element={token && userType === 'aluno' ? <AlunoLayout user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/professor/*" element={token && userType === 'professor' ? <ProfessorLayout user={user} onLogout={handleLogout} /> : <Navigate to="/admin-login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
