import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  scoreCard: {
    textAlign: 'center',
    color: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    padding: '32px 24px'
  },
  scoreNumber: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '8px',
    margin: '0 0 8px 0'
  },
  scoreLabel: {
    fontSize: '18px',
    marginBottom: '24px',
    margin: '0 0 24px 0'
  },
  progressBarContainer: {
    width: '100%',
    background: 'rgba(255,255,255,0.3)',
    borderRadius: '9999px',
    height: '12px',
    marginBottom: '16px'
  },
  progressBar: {
    height: '12px',
    borderRadius: '9999px'
  },
  percentage: {
    fontSize: '18px',
    fontWeight: '600'
  },
  celebrationBox: {
    textAlign: 'center',
    marginTop: '24px'
  },
  celebrationEmoji: {
    fontSize: '48px',
    marginBottom: '12px'
  },
  celebrationTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    marginBottom: '8px',
    margin: '0 0 8px 0'
  },
  celebrationText: {
    opacity: 0.95
  },
  emptyStateBox: {
    background: '#fef3c7',
    border: '1px solid #fcd34d',
    borderRadius: '12px',
    padding: '32px 24px',
    textAlign: 'center'
  },
  emptyStateEmoji: {
    fontSize: '48px',
    marginBottom: '16px'
  },
  emptyStateTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#78350f',
    marginBottom: '8px',
    margin: '0 0 8px 0'
  },
  emptyStateText: {
    color: '#92400e',
    marginBottom: '24px',
    margin: '0 0 24px 0'
  },
  emptyStateButton: {
    background: '#d97706',
    color: 'white',
    fontWeight: 'bold',
    padding: '8px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'background 200ms'
  },
  errorBox: {
    background: '#fee2e2',
    border: '1px solid #fca5a5',
    color: '#dc2626',
    padding: '12px 16px',
    borderRadius: '8px',
    fontSize: '14px'
  },
  skillsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  skillsTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#3b82f6',
    margin: 0
  },
  skillCard: {
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    padding: '24px',
    borderLeft: '4px solid #f97316'
  },
  skillCode: {
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#1f2937',
    marginBottom: '8px',
    margin: '0 0 8px 0'
  },
  skillDescription: {
    color: '#4b5563',
    fontSize: '14px',
    margin: 0
  },
  reinforcementTitle: {
    fontWeight: '600',
    color: '#1f2937',
    marginTop: '16px',
    marginBottom: '12px'
  },
  reinforcementLink: {
    display: 'block',
    padding: '12px',
    background: '#fef3c7',
    borderRadius: '8px',
    border: '1px solid #fcd34d',
    textDecoration: 'none',
    transition: 'background 200ms',
    marginBottom: '8px'
  },
  reinforcementTitle2: {
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: '4px',
    margin: '0 0 4px 0'
  },
  reinforcementCode: {
    fontSize: '12px',
    color: '#4b5563',
    margin: 0
  },
  emptyReinforcement: {
    fontSize: '12px',
    color: '#6b7280',
    fontStyle: 'italic'
  },
  buttonsContainer: {
    display: 'flex',
    gap: '16px',
    marginTop: '24px'
  },
  button: {
    flex: 1,
    color: 'white',
    fontWeight: 'bold',
    padding: '16px 24px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    transition: 'all 200ms'
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
  },
  secondaryButton: {
    background: '#d1d5db',
    color: '#1f2937'
  },
  loadingText: {
    textAlign: 'center',
    padding: '48px 24px',
    color: '#64748b'
  }
}

export default function Resultado({ token }) {
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await api.resultado(token)
        setResultado(data)
      } catch (err) {
        setErro('Erro ao carregar resultado')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [token])

  if (loading) return <div style={styles.loadingText}>Carregando resultados...</div>

  if (resultado?.sem_respostas) {
    return (
      <div style={styles.container}>
        <div style={styles.emptyStateBox}>
          <div style={styles.emptyStateEmoji}>📋</div>
          <h2 style={styles.emptyStateTitle}>Nenhuma resposta</h2>
          <p style={styles.emptyStateText}>Você ainda não respondeu o diagnóstico.</p>
          <button
            onClick={() => navigate('/aluno/diagnostico')}
            style={styles.emptyStateButton}
            onMouseEnter={(e) => e.currentTarget.style.background = '#b45309'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#d97706'}
          >
            Responder diagnóstico
          </button>
        </div>
      </div>
    )
  }

  const { acertos, total, blocos } = resultado
  const percentual = Math.round((acertos / total) * 100)
  const parabenizar = acertos === total

  return (
    <div style={styles.container}>
      {/* Score */}
      <div style={{
        ...styles.scoreCard,
        background: parabenizar
          ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
          : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
      }}>
        <div>
          <div style={styles.scoreNumber}>{acertos}/{total}</div>
          <p style={styles.scoreLabel}>Questões acertadas</p>
          <div style={styles.progressBarContainer}>
            <div
              style={{
                ...styles.progressBar,
                width: `${percentual}%`,
                background: parabenizar ? 'white' : '#fbbf24'
              }}
            ></div>
          </div>
          <p style={styles.percentage}>{percentual}%</p>
        </div>

        {parabenizar && (
          <div style={styles.celebrationBox}>
            <div style={styles.celebrationEmoji}>🎉</div>
            <p style={styles.celebrationTitle}>Parabéns!</p>
            <p style={styles.celebrationText}>Você acertou todas as questões!</p>
          </div>
        )}
      </div>

      {erro && (
        <div style={styles.errorBox}>
          {erro}
        </div>
      )}

      {/* Habilidades com dificuldade */}
      {blocos && blocos.length > 0 && (
        <div style={styles.skillsContainer}>
          <h2 style={styles.skillsTitle}>Habilidades para desenvolver</h2>

          {blocos.map((bloco) => (
            <div key={bloco.habilidade.id} style={styles.skillCard}>
              <div>
                <h3 style={styles.skillCode}>{bloco.habilidade.codigo}</h3>
                <p style={styles.skillDescription}>{bloco.habilidade.descricao}</p>
              </div>

              {/* Reforços */}
              {bloco.reforcos.length > 0 && (
                <div>
                  <h4 style={styles.reinforcementTitle}>📚 Materiais de reforço:</h4>
                  <div>
                    {bloco.reforcos.map((reforco) => (
                      <a
                        key={reforco.id}
                        href={reforco.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.reinforcementLink}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#fef08a'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#fef3c7'}
                      >
                        <div style={styles.reinforcementTitle2}>{reforco.titulo}</div>
                        <div style={styles.reinforcementCode}>{reforco.habilidade.codigo}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {bloco.reforcos.length === 0 && (
                <p style={styles.emptyReinforcement}>Nenhum material de reforço disponível no momento.</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Botões */}
      <div style={styles.buttonsContainer}>
        <button
          onClick={() => navigate('/aluno/diagnostico')}
          style={{ ...styles.button, ...styles.primaryButton }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 20px rgba(59, 130, 246, 0.3)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          Fazer diagnóstico novamente
        </button>
        <button
          onClick={() => navigate('/aluno')}
          style={{ ...styles.button, ...styles.secondaryButton }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#b4b8bf'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#d1d5db'}
        >
          Voltar
        </button>
      </div>
    </div>
  )
}
