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
    fontSize: '20px',
    cursor: 'pointer',
    transition: 'transform 200ms'
  },
  main: {
    flex: 1,
    maxWidth: '900px',
    margin: '0 auto',
    padding: '64px 24px',
    width: '100%'
  },
  section: {
    marginBottom: '48px'
  },
  sectionTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: '24px',
    margin: '0 0 24px 0'
  },
  sectionText: {
    fontSize: '18px',
    color: '#374151',
    lineHeight: '1.8',
    marginBottom: '16px'
  },
  highlight: {
    color: '#2563eb',
    fontWeight: '600'
  },
  highlightGreen: {
    color: '#10b981',
    fontWeight: '600'
  },
  heroCard: {
    background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
    borderRadius: '16px',
    padding: '48px 32px',
    marginBottom: '48px',
    textAlign: 'center',
    border: '1px solid #93c5fd'
  },
  heroEmoji: {
    fontSize: '72px',
    marginBottom: '24px'
  },
  heroTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: '16px',
    margin: '0 0 16px 0'
  },
  heroSubtitle: {
    fontSize: '20px',
    color: '#1e40af',
    margin: 0
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
    marginBottom: '48px'
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '32px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
    borderTop: '4px solid #2563eb'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: '16px',
    margin: '0 0 16px 0'
  },
  cardText: {
    color: '#475569',
    fontSize: '16px',
    lineHeight: '1.6',
    margin: 0
  },
  quote: {
    background: 'linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)',
    borderLeft: '4px solid #2563eb',
    padding: '24px',
    borderRadius: '8px',
    fontStyle: 'italic',
    fontSize: '18px',
    color: '#1f2937',
    marginBottom: '48px'
  },
  footer: {
    background: 'white',
    borderTop: '1px solid #e2e8f0',
    padding: '32px 24px',
    textAlign: 'center'
  },
  footerContent: {
    maxWidth: '1400px',
    margin: '0 auto'
  },
  backButton: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: '#f3f4f6',
    color: '#475569',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'background 200ms',
    textDecoration: 'none',
    marginBottom: '32px'
  }
}

export default function About() {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <div
            style={styles.logo}
            onClick={() => navigate('/')}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            T
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>
              Theemin
            </h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b' }}>
              Sobre a plataforma
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          style={styles.backButton}
          onMouseEnter={(e) => e.currentTarget.style.background = '#e5e7eb'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#f3f4f6'}
        >
          ← Voltar
        </button>

        {/* Hero Section */}
        <div style={styles.heroCard}>
          <div style={styles.heroEmoji}>⭐</div>
          <h1 style={styles.heroTitle}>Theemin</h1>
          <p style={styles.heroSubtitle}>Uma estrela que ilumina seu caminho de aprendizado</p>
        </div>

        {/* About the Name */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>O Nome Theemin</h2>
          <p style={styles.sectionText}>
            <span style={styles.highlight}>Theemin</span> é o nome de uma estrela localizada na constelação de Lepus,
            também conhecida como <span style={styles.highlight}>Epsilon Leporis</span>. É uma estrela brilhante
            que, assim como as estrelas que guiaram navegadores pelo céu, nos motiva a iluminar caminhos e orientar
            jornadas de aprendizado.
          </p>
          <p style={styles.sectionText}>
            Escolhemos este nome porque acreditamos que a educação é como uma estrela:
            <span style={styles.highlight}> brilha constantemente, orienta, transforma e inspira</span>
            quem a segue.
          </p>
        </div>

        {/* Pronunciation */}
        <div style={{...styles.card, background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', borderTopColor: '#0ea5e9', marginBottom: '48px'}}>
          <h3 style={styles.cardTitle}>🔊 Como Pronunciar</h3>
          <p style={{...styles.cardText, fontSize: '18px', fontWeight: '600', color: '#0369a1', marginBottom: '12px'}}>
            THEE-min
          </p>
          <p style={styles.cardText}>
            <span style={{fontWeight: '600'}}>Dividido em sílabas:</span>
          </p>
          <ul style={{margin: '12px 0 12px 0', paddingLeft: '20px', color: '#475569'}}>
            <li style={{marginBottom: '8px'}}>
              <span style={{fontWeight: '600'}}>THEE</span> - rima com "três" em português
            </li>
            <li style={{marginBottom: '8px'}}>
              <span style={{fontWeight: '600'}}>min</span> - como em "minuto"
            </li>
          </ul>
          <p style={{...styles.cardText, marginTop: '12px'}}>
            <span style={{fontWeight: '600'}}>Acento tônico:</span> na primeira sílaba <span style={{fontWeight: '600'}}>THEE</span>-min
          </p>
        </div>

        {/* Why Stars Matter */}
        <div style={styles.contentGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>✨ Inspiração</h3>
            <p style={styles.cardText}>
              As estrelas têm inspirado a humanidade por milhares de anos. Theemin segue essa tradição,
              inspirando estudantes a alcançarem seus potenciais máximos.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🧭 Orientação</h3>
            <p style={styles.cardText}>
              Assim como as estrelas guiam navegadores, Theemin orienta cada aluno através de um
              diagnóstico inteligente e reforço personalizado.
            </p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🌟 Brilho Único</h3>
            <p style={styles.cardText}>
              Cada estrela brilha de sua própria maneira. Theemin celebra a unicidade de cada aluno
              com aprendizado verdadeiramente personalizado.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Nossa Missão</h2>
          <div style={styles.quote}>
            "Usar inteligência artificial para iluminar o caminho educacional de cada aluno,
            ajudando-os a descobrir seu próprio brilho e alcançar excelência acadêmica."
          </div>
          <p style={styles.sectionText}>
            Theemin foi desenvolvida com o compromisso de tornar a educação mais <span style={styles.highlight}>inteligente,
            inclusiva e personalizada</span> para escolas públicas brasileiras. Combinamos tecnologia de ponta com
            pedagogia sólida para criar uma plataforma que realmente faz diferença.
          </p>
        </div>

        {/* Key Features */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Como Theemin Brilha</h2>
          <div style={styles.contentGrid}>
            <div style={{...styles.card, borderTopColor: '#3b82f6'}}>
              <h3 style={styles.cardTitle}>📊 Diagnóstico Inteligente</h3>
              <p style={styles.cardText}>
                Avalia o conhecimento do aluno de forma rápida e precisa, identificando exatamente
                onde está a dificuldade.
              </p>
            </div>

            <div style={{...styles.card, borderTopColor: '#10b981'}}>
              <h3 style={styles.cardTitle}>🎯 Reforço Personalizado</h3>
              <p style={styles.cardText}>
                Com base nos resultados, oferece materiais de reforço selecionados especificamente
                para as necessidades de cada aluno.
              </p>
            </div>

            <div style={{...styles.card, borderTopColor: '#f59e0b'}}>
              <h3 style={styles.cardTitle}>📈 Acompanhamento Contínuo</h3>
              <p style={styles.cardText}>
                Professores podem monitorar o progresso de seus alunos em tempo real, ajustando
                estratégias quando necessário.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>Nossos Valores</h2>
          <p style={styles.sectionText}>
            <span style={styles.highlight}>Integridade:</span> Usamos apenas dados fictícios até aprovação
            do Comitê de Ética, garantindo responsabilidade com a privacidade estudantil.
          </p>
          <p style={styles.sectionText}>
            <span style={styles.highlightGreen}>Inclusão:</span> Desenvolvida especificamente para escolas
            públicas, democratizando acesso a tecnologia educacional de qualidade.
          </p>
          <p style={styles.sectionText}>
            <span style={styles.highlight}>Inovação:</span> Combinamos IA, pedagogia e design para criar
            uma experiência educacional do futuro.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={{ color: '#64748b', margin: '0 0 12px 0' }}>
            Theemin - Onde cada aluno é uma estrela
          </p>
          <p style={{ color: '#94a3b8', fontSize: '12px', margin: 0 }}>
            Plataforma de aprendizado personalizado com IA
          </p>
        </div>
      </div>
    </div>
  )
}
