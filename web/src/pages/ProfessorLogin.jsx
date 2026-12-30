import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(to bottom, #f8fafc, #f1f5f9)',
    display: 'flex',
    flexDirection: 'column'
  },
  header: {
    background: 'white',
    borderBottom: '1px solid #e2e8f0',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    padding: '16px'
  },
  headerLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '12px',
    color: 'inherit',
    textDecoration: 'none',
    opacity: 1,
    transition: 'opacity 200ms',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  logo: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '14px'
  },
  content: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px'
  },
  card: {
    background: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 25px rgba(0,0,0,0.1)',
    padding: '32px',
    maxWidth: '400px',
    width: '100%'
  },
  cardHeader: {
    textAlign: 'center',
    marginBottom: '32px'
  },
  avatarContainer: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    margin: '0 auto 16px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#1e293b'
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '500',
    fontFamily: 'inherit',
    transition: 'border 200ms, box-shadow 200ms'
  },
  button: {
    padding: '12px 16px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'box-shadow 200ms',
    marginTop: '8px'
  },
  error: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#dc2626',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500'
  },
  footer: {
    textAlign: 'center',
    marginTop: '24px',
    paddingTop: '24px',
    borderTop: '1px solid #e2e8f0'
  },
  footerLink: {
    color: '#475569',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 200ms'
  }
}

export default function ProfessorLogin({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')
    setLoading(true)

    try {
      const data = await api.login(username, password)
      onLogin(data.key, { username })
      navigate('/professor')
    } catch (err) {
      setErro('Usuário ou senha inválidos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <Link to="/" style={styles.headerLink} onMouseEnter={(e) => e.currentTarget.style.opacity = 0.8} onMouseLeave={(e) => e.currentTarget.style.opacity = 1}>
          <div style={styles.logo}>PA</div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#0f172a' }}>
              Plataforma de aprendizagem
            </div>
            <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>Voltar</div>
          </div>
        </Link>
      </div>

      {/* Main */}
      <div style={styles.content}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.avatarContainer}>👨‍🏫</div>
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#0f172a', margin: '0 0 4px' }}>Login Professor</h1>
            <p style={{ color: '#475569', fontSize: '14px', margin: 0 }}>Acesso para gerenciar turmas</p>
          </div>

          {erro && <div style={styles.error}>{erro}</div>}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Usuário</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={styles.input}
                placeholder="seu_usuario"
                required
                onFocus={(e) => {
                  e.target.style.borderColor = '#10b981'
                  e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Senha</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
                placeholder="••••••••"
                required
                onFocus={(e) => {
                  e.target.style.borderColor = '#10b981'
                  e.target.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{...styles.button, opacity: loading ? 0.7 : 1}}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.3)')}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              {loading ? '⌛ Entrando...' : 'Entrar'}
            </button>
          </form>

          <div style={styles.footer}>
            <Link to="/" style={{...styles.footerLink, fontSize: '14px'}} onMouseEnter={(e) => e.currentTarget.style.color = '#10b981'} onMouseLeave={(e) => e.currentTarget.style.color = '#475569'}>
              ← Voltar para seleção
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
