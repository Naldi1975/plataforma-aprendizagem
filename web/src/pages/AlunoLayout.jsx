import { Routes, Route, useNavigate } from 'react-router-dom'
import Dashboard from './Aluno/Dashboard'
import Diagnostico from './Aluno/Diagnostico'
import Resultado from './Aluno/Resultado'
import { api } from '../api'

export default function AlunoLayout({ user, onLogout }) {
  const navigate = useNavigate()
  const token = user.token || localStorage.getItem('token')

  const handleLogout = async () => {
    try {
      await api.logout(token)
    } catch (err) {
      console.error('Erro ao fazer logout:', err)
    }
    onLogout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              PA
            </div>
            <div>
              <h1 className="font-bold text-slate-900">Plataforma de aprendizagem</h1>
              <p className="text-xs text-slate-500">Bem-vindo, {user?.username || 'aluno'}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-semibold transition text-sm"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Dashboard token={token} />} />
          <Route path="/diagnostico" element={<Diagnostico token={token} />} />
          <Route path="/resultado" element={<Resultado token={token} />} />
        </Routes>
      </main>
    </div>
  )
}
