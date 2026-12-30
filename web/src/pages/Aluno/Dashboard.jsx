import { useNavigate } from 'react-router-dom'

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  },
  welcomeCard: {
    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    borderRadius: '16px',
    padding: '48px',
    border: '1px solid #93c5fd',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)'
  },
  welcomeTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: '16px',
    margin: '0 0 16px 0'
  },
  welcomeText: {
    fontSize: '18px',
    color: '#1e40af',
    maxWidth: '800px',
    margin: 0
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px'
  },
  cardButton: {
    position: 'relative',
    height: '320px',
    borderRadius: '16px',
    overflow: 'hidden',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 300ms',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    padding: '32px 24px',
    textAlign: 'center',
    fontSize: '16px',
    fontFamily: 'inherit',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
  },
  diagnosticoCard: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
  },
  resultadoCard: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  emoji: {
    fontSize: '56px',
    marginBottom: '24px',
    transition: 'transform 300ms'
  },
  cardTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '12px',
    margin: '0 0 12px 0'
  },
  cardDescription: {
    fontSize: '16px',
    marginBottom: '24px',
    opacity: 0.95,
    margin: '0 0 24px 0',
    maxWidth: '280px'
  },
  cardButton2: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(255,255,255,0.2)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '16px',
    transition: 'background 200ms'
  },
  infoCard: {
    background: '#fef3c7',
    borderLeft: '4px solid #f59e0b',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    gap: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
  },
  infoIcon: {
    fontSize: '32px'
  },
  infoTitle: {
    fontWeight: 'bold',
    color: '#78350f',
    marginBottom: '8px',
    margin: '0 0 8px 0'
  },
  infoText: {
    color: '#92400e',
    margin: 0
  }
}

export default function Dashboard({ token }) {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      {/* Welcome card */}
      <div style={styles.welcomeCard}>
        <h1 style={styles.welcomeTitle}>
          Bem-vindo à sua jornada de aprendizado!
        </h1>
        <p style={styles.welcomeText}>
          Responda o diagnóstico para conhecer seu nível de desenvolvimento, identificar suas dificuldades e receber materiais personalizados de reforço.
        </p>
      </div>

      {/* Action buttons */}
      <div style={styles.gridContainer}>
        {/* Diagnóstico */}
        <button
          onClick={() => navigate('/aluno/diagnostico')}
          style={{ ...styles.cardButton, ...styles.diagnosticoCard }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(59, 130, 246, 0.3)'
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.querySelector('[data-emoji]').style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.querySelector('[data-emoji]').style.transform = 'scale(1)'
          }}
        >
          <div style={styles.emoji} data-emoji>📝</div>
          <h2 style={styles.cardTitle}>Fazer Diagnóstico</h2>
          <p style={styles.cardDescription}>
            Responda questões para conhecer seu nível e suas dificuldades
          </p>
          <button
            style={styles.cardButton2}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onClick={(e) => {
              e.stopPropagation()
              navigate('/aluno/diagnostico')
            }}
          >
            Começar <span style={{ fontSize: '20px' }}>→</span>
          </button>
        </button>

        {/* Resultados */}
        <button
          onClick={() => navigate('/aluno/resultado')}
          style={{ ...styles.cardButton, ...styles.resultadoCard }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = '0 20px 40px rgba(16, 185, 129, 0.3)'
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.querySelector('[data-emoji]').style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.querySelector('[data-emoji]').style.transform = 'scale(1)'
          }}
        >
          <div style={styles.emoji} data-emoji>📊</div>
          <h2 style={styles.cardTitle}>Ver Resultados</h2>
          <p style={styles.cardDescription}>
            Acompanhe seu progresso e materiais de reforço
          </p>
          <button
            style={styles.cardButton2}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onClick={(e) => {
              e.stopPropagation()
              navigate('/aluno/resultado')
            }}
          >
            Ver agora <span style={{ fontSize: '20px' }}>→</span>
          </button>
        </button>
      </div>

      {/* Info card */}
      <div style={styles.infoCard}>
        <div style={styles.infoIcon}>💡</div>
        <div>
          <h3 style={styles.infoTitle}>Dica importante</h3>
          <p style={styles.infoText}>
            Para melhorar seu aprendizado, responda o diagnóstico com atenção. Os resultados vão mostrar exatamente em quais habilidades você precisa se dedicar mais, com materiais de reforço selecionados especialmente para você.
          </p>
        </div>
      </div>
    </div>
  )
}
