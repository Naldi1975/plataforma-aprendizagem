import { useNavigate } from 'react-router-dom'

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
    padding: '24px'
  },
  headerContent: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logo: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '20px'
  },
  main: {
    flex: 1,
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '64px 24px',
    width: '100%'
  },
  welcomeSection: {
    textAlign: 'center',
    marginBottom: '64px'
  },
  welcomeTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: '16px',
    lineHeight: '1.2'
  },
  welcomeSubtitle: {
    fontSize: '20px',
    color: '#475569'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '32px',
    maxWidth: '900px',
    margin: '0 auto 64px'
  },
  card: {
    position: 'relative',
    height: '320px',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 300ms ease',
    transform: 'translateY(0)',
    background: 'transparent'
  },
  cardBlue: {
    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
  },
  cardGreen: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
  },
  cardContent: {
    position: 'relative',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    padding: '32px',
    textAlign: 'center',
    zIndex: 10
  },
  emoji: {
    fontSize: '64px',
    marginBottom: '24px',
    transition: 'transform 300ms ease'
  },
  cardTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '12px'
  },
  cardDesc: {
    fontSize: '16px',
    marginBottom: '24px',
    opacity: 0.95
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(255,255,255,0.2)',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 200ms ease'
  },
  footer: {
    textAlign: 'center',
    color: '#475569',
    marginTop: '64px'
  }
}

export default function Selecionar() {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>T</div>
          <div>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>
              Theemin
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Aprendizado personalizado com IA
            </p>
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={styles.main}>
        <div style={styles.welcomeSection}>
          <h2 style={styles.welcomeTitle}>Bem-vindo!</h2>
          <p style={styles.welcomeSubtitle}>Escolha seu perfil para acessar a plataforma</p>
        </div>

        <div style={styles.grid}>
          {/* Aluno */}
          <button
            onClick={() => navigate('/login')}
            style={{...styles.card, ...styles.cardBlue}}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={styles.cardContent}>
              <div style={styles.emoji}>👨‍🎓</div>
              <h3 style={styles.cardTitle}>Sou Aluno</h3>
              <p style={styles.cardDesc}>
                Responda questões e acompanhe seu progresso
              </p>
              <div style={styles.button}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
              >
                Entrar <span style={{ fontSize: '20px' }}>→</span>
              </div>
            </div>
          </button>

          {/* Professor */}
          <button
            onClick={() => navigate('/admin-login')}
            style={{...styles.card, ...styles.cardGreen}}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={styles.cardContent}>
              <div style={styles.emoji}>👨‍🏫</div>
              <h3 style={styles.cardTitle}>Sou Professor</h3>
              <p style={styles.cardDesc}>
                Gerenciar turmas e acompanhar alunos
              </p>
              <div style={styles.button}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
              >
                Entrar <span style={{ fontSize: '20px' }}>→</span>
              </div>
            </div>
          </button>
        </div>

        <div style={styles.footer}>
          <p>Theemin - Aprendizado personalizado com IA para escolas públicas</p>
          <button
            onClick={() => navigate('/about')}
            style={{
              background: 'none',
              border: 'none',
              color: '#2563eb',
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: '14px',
              fontWeight: '600',
              marginTop: '8px',
              transition: 'color 200ms'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#1d4ed8'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#2563eb'}
          >
            Saiba mais sobre Theemin
          </button>
        </div>
      </div>
    </div>
  )
}
