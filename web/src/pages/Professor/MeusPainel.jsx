import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api'

const styles = {
  header: {
    marginBottom: '32px'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#0f172a',
    margin: '0 0 8px'
  },
  subtitle: {
    fontSize: '16px',
    color: '#475569',
    margin: 0
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '24px'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
    transition: 'all 300ms ease'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#0f172a',
    margin: '0 0 8px'
  },
  cardMeta: {
    fontSize: '14px',
    color: '#475569',
    margin: '4px 0'
  },
  badge: {
    display: 'inline-block',
    background: '#ecfdf5',
    color: '#065f46',
    padding: '4px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '600',
    marginTop: '12px'
  },
  button: {
    display: 'inline-block',
    marginTop: '16px',
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'box-shadow 200ms'
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '64px 24px',
    color: '#475569'
  },
  emptyContainer: {
    textAlign: 'center',
    padding: '64px 24px',
    background: 'white',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  },
  emptyEmoji: {
    fontSize: '48px',
    marginBottom: '16px'
  }
}

export default function MeusPainel({ token }) {
  const [turmas, setTurmas] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await api.turmas(token)
        setTurmas(data)
      } catch (err) {
        setErro('Erro ao carregar turmas')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [token])

  if (loading) {
    return <div style={styles.loadingContainer}>Carregando turmas...</div>
  }

  if (erro) {
    return <div style={{...styles.loadingContainer, color: '#dc2626'}}>{erro}</div>
  }

  if (turmas.length === 0) {
    return (
      <div>
        <div style={styles.header}>
          <h1 style={styles.title}>Minhas Turmas</h1>
          <p style={styles.subtitle}>Você ainda não tem nenhuma turma</p>
        </div>
        <div style={styles.emptyContainer}>
          <div style={styles.emptyEmoji}>📚</div>
          <h2 style={{ color: '#0f172a', marginTop: 0 }}>Nenhuma turma encontrada</h2>
          <p style={{ color: '#475569' }}>Contate o administrador para adicionar turmas</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div style={styles.header}>
        <h1 style={styles.title}>Minhas Turmas</h1>
        <p style={styles.subtitle}>{turmas.length} turma{turmas.length !== 1 ? 's' : ''} cadastrada{turmas.length !== 1 ? 's' : ''}</p>
      </div>

      <div style={styles.grid}>
        {turmas.map((turma) => (
          <div
            key={turma.id}
            style={styles.card}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'
              e.currentTarget.style.transform = 'translateY(-4px)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <h3 style={styles.cardTitle}>{turma.nome}</h3>
            <p style={styles.cardMeta}>{turma.escola}</p>
            <p style={styles.cardMeta}>Ano letivo: {turma.ano_letivo}</p>
            <span style={styles.badge}>
              {turma.alunos_count} aluno{turma.alunos_count !== 1 ? 's' : ''}
            </span>
            <button
              onClick={() => navigate(`/professor/turma/${turma.id}`)}
              style={styles.button}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(16, 185, 129, 0.3)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              Ver detalhes →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
