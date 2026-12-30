import { Routes, Route, useNavigate } from 'react-router-dom'
import MeusPainel from './Professor/MeusPainel'
import DetalheTurma from './Professor/DetalheTurma'
import { api } from '../api'

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f8fafc'
  },
  header: {
    background: 'white',
    borderBottom: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    position: 'sticky',
    top: 0,
    zIndex: 50
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold'
  },
  logoutButton: {
    padding: '8px 16px',
    background: '#fef2f2',
    color: '#dc2626',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background 200ms'
  },
  main: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '32px 24px'
  }
}

export default function ProfessorLayout({ user, onLogout }) {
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
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>PA</div>
            <div>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#0f172a' }}>
                Plataforma de aprendizagem
              </h1>
              <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#64748b' }}>
                Painel do Professor - {user?.username || 'Professor'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={styles.logoutButton}
            onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#fef2f2'}
          >
            Sair
          </button>
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        <Routes>
          <Route path="/" element={<MeusPainel token={token} />} />
          <Route path="/turma/:turmaId" element={<DetalheTurma token={token} />} />
        </Routes>
      </main>
    </div>
  )
}
