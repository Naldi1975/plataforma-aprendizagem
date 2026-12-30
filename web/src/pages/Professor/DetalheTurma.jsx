import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '../../api'

const styles = {
  header: {
    marginBottom: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  titleSection: {
    flex: 1
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#0f172a',
    margin: 0
  },
  subtitle: {
    fontSize: '14px',
    color: '#475569',
    margin: '8px 0 0'
  },
  backButton: {
    padding: '10px 20px',
    background: '#f1f5f9',
    color: '#475569',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 200ms'
  },
  section: {
    marginBottom: '32px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: '16px'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    background: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  tableHeader: {
    background: '#f8fafc',
    borderBottom: '2px solid #e2e8f0'
  },
  tableHeaderCell: {
    padding: '16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#0f172a',
    fontSize: '14px'
  },
  tableBody: {
  },
  tableRow: {
    borderBottom: '1px solid #e2e8f0',
    transition: 'background 200ms'
  },
  tableCell: {
    padding: '16px',
    color: '#475569',
    fontSize: '14px'
  },
  badge: {
    display: 'inline-block',
    padding: '6px 12px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: '600'
  },
  badgeSuccess: {
    background: '#ecfdf5',
    color: '#065f46'
  },
  badgeDanger: {
    background: '#fef2f2',
    color: '#991b1b'
  },
  progressBar: {
    width: '100%',
    height: '8px',
    background: '#e2e8f0',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '8px'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)',
    transition: 'width 300ms ease'
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '64px 24px',
    color: '#475569'
  }
}

export default function DetalheTurma({ token }) {
  const { turmaId } = useParams()
  const [dados, setDados] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await api.desempenho_turma(token, turmaId)
        setDados(data)
      } catch (err) {
        setErro('Erro ao carregar dados da turma')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [token, turmaId])

  if (loading) {
    return <div style={styles.loadingContainer}>Carregando dados da turma...</div>
  }

  if (erro || !dados) {
    return <div style={{...styles.loadingContainer, color: '#dc2626'}}>{erro}</div>
  }

  const { turma, alunos_info, habilidades_info } = dados

  return (
    <div>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.titleSection}>
          <h1 style={styles.title}>{turma.nome}</h1>
          <p style={styles.subtitle}>{turma.escola} · Ano {turma.ano_letivo}</p>
        </div>
        <button
          onClick={() => navigate('/professor')}
          style={styles.backButton}
          onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#f1f5f9'}
        >
          ← Voltar
        </button>
      </div>

      {/* Alunos */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Desempenho dos Alunos</h2>
        <table style={styles.table}>
          <thead style={styles.tableHeader}>
            <tr>
              <th style={styles.tableHeaderCell}>Aluno</th>
              <th style={styles.tableHeaderCell}>Respondeu</th>
              <th style={styles.tableHeaderCell}>Acertos</th>
            </tr>
          </thead>
          <tbody style={styles.tableBody}>
            {alunos_info.map((info) => (
              <tr key={info.aluno.id} style={styles.tableRow} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                <td style={styles.tableCell}>{info.aluno.first_name || info.aluno.username}</td>
                <td style={styles.tableCell}>
                  <span style={{...styles.badge, ...(info.respondeu ? styles.badgeSuccess : styles.badgeDanger)}}>
                    {info.respondeu ? 'Sim' : 'Não'}
                  </span>
                </td>
                <td style={styles.tableCell}>
                  {info.respondeu ? `${info.acertos} de ${info.total}` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Habilidades */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Desempenho por Habilidade BNCC</h2>
        <table style={styles.table}>
          <thead style={styles.tableHeader}>
            <tr>
              <th style={styles.tableHeaderCell}>Habilidade</th>
              <th style={styles.tableHeaderCell}>Acertos</th>
              <th style={styles.tableHeaderCell}>Taxa</th>
            </tr>
          </thead>
          <tbody style={styles.tableBody}>
            {habilidades_info.filter(h => h.total > 0).map((info) => {
              const percentual = Math.round((info.acertos / info.total) * 100)
              return (
                <tr key={info.habilidade.id} style={styles.tableRow} onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                  <td style={styles.tableCell}>
                    <strong>{info.habilidade.codigo}</strong>
                  </td>
                  <td style={styles.tableCell}>
                    {info.acertos} de {info.total}
                  </td>
                  <td style={styles.tableCell}>
                    <div style={styles.progressBar}>
                      <div style={{...styles.progressFill, width: `${percentual}%`}}></div>
                    </div>
                    <span style={{ fontSize: '12px', color: '#475569', fontWeight: '600' }}>{percentual}%</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
