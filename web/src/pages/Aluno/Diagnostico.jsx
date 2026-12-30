import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api'

export default function Diagnostico({ token }) {
  const [questoes, setQuestoes] = useState([])
  const [respostas, setRespostas] = useState({})
  const [loading, setLoading] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const carregar = async () => {
      try {
        const data = await api.questoes(token)
        setQuestoes(data)
      } catch (err) {
        setErro('Erro ao carregar questões')
      } finally {
        setLoading(false)
      }
    }
    carregar()
  }, [token])

  const handleResposta = (questaoId, valor) => {
    setRespostas({ ...respostas, [questaoId]: valor })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Valida se respondeu tudo
    if (Object.keys(respostas).length !== questoes.length) {
      setErro('Responda todas as questões antes de enviar')
      return
    }

    setEnviando(true)
    try {
      const payload = questoes.map(q => ({
        questao_id: q.id,
        marcada: respostas[q.id]
      }))

      await api.submeter_respostas(token, payload)
      navigate('/aluno/resultado')
    } catch (err) {
      setErro('Erro ao enviar respostas')
    } finally {
      setEnviando(false)
    }
  }

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    header: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
      padding: '24px'
    },
    headerTitle: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#3b82f6',
      marginBottom: '8px',
      margin: '0 0 8px 0'
    },
    headerSubtitle: {
      color: '#4b5563',
      margin: 0
    },
    errorBox: {
      background: '#fee2e2',
      border: '1px solid #fca5a5',
      color: '#dc2626',
      padding: '12px 16px',
      borderRadius: '8px',
      fontSize: '14px'
    },
    form: {
      display: 'flex',
      flexDirection: 'column',
      gap: '24px'
    },
    questionCard: {
      background: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
      padding: '24px',
      borderLeft: '4px solid #3b82f6'
    },
    questionHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '16px'
    },
    questionNumber: {
      background: '#3b82f6',
      color: 'white',
      borderRadius: '50%',
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: '14px',
      flexShrink: 0
    },
    questionText: {
      fontSize: '16px',
      fontWeight: '600',
      color: '#1f2937',
      marginTop: '4px',
      margin: '4px 0 0 0'
    },
    optionsContainer: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginLeft: '48px'
    },
    optionLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px',
      borderRadius: '8px',
      cursor: 'pointer',
      transition: 'background 200ms'
    },
    optionInput: {
      cursor: 'pointer',
      width: '16px',
      height: '16px'
    },
    optionLetter: {
      fontWeight: '600',
      color: '#3b82f6',
      width: '24px'
    },
    optionText: {
      color: '#374151'
    },
    submitButton: {
      width: '100%',
      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      color: 'white',
      fontWeight: 'bold',
      padding: '16px 24px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      transition: 'all 200ms',
      marginTop: '16px'
    },
    loadingText: {
      textAlign: 'center',
      padding: '48px 24px',
      color: '#64748b'
    }
  }

  if (loading) return <div style={styles.loadingText}>Carregando questões...</div>

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.headerTitle}>Diagnóstico</h1>
        <p style={styles.headerSubtitle}>Responda todas as questões</p>
      </div>

      {erro && (
        <div style={styles.errorBox}>
          {erro}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        {questoes.map((questao, idx) => (
          <div key={questao.id} style={styles.questionCard}>
            <div style={styles.questionHeader}>
              <span style={styles.questionNumber}>
                {idx + 1}
              </span>
              <h3 style={styles.questionText}>
                {questao.enunciado}
              </h3>
            </div>

            <div style={styles.optionsContainer}>
              {['A', 'B', 'C', 'D'].map(letra => {
                const alternativa = questao[`alternativa_${letra.toLowerCase()}`]
                return (
                  <label
                    key={letra}
                    style={styles.optionLabel}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#f0f9ff'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <input
                      type="radio"
                      name={`questao_${questao.id}`}
                      value={letra}
                      checked={respostas[questao.id] === letra}
                      onChange={() => handleResposta(questao.id, letra)}
                      style={styles.optionInput}
                    />
                    <span style={styles.optionLetter}>{letra}.</span>
                    <span style={styles.optionText}>{alternativa}</span>
                  </label>
                )
              })}
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={enviando}
          style={{
            ...styles.submitButton,
            opacity: enviando ? 0.6 : 1,
            pointerEvents: enviando ? 'none' : 'auto'
          }}
          onMouseEnter={(e) => !enviando && (e.currentTarget.style.boxShadow = '0 10px 20px rgba(59, 130, 246, 0.3)')}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          {enviando ? 'Enviando...' : 'Enviar respostas'}
        </button>
      </form>
    </div>
  )
}
