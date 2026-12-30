import { useNavigate } from 'react-router-dom'

export default function Dashboard({ token }) {
  const navigate = useNavigate()

  return (
    <div className="space-y-8">
      {/* Welcome card */}
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl shadow-lg p-8 md:p-12 border border-blue-200">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
          Bem-vindo à sua jornada de aprendizado!
        </h1>
        <p className="text-lg text-blue-700 max-w-2xl">
          Responda o diagnóstico para conhecer seu nível de desenvolvimento, identificar suas dificuldades e receber materiais personalizados de reforço.
        </p>
      </div>

      {/* Action buttons */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Diagnóstico */}
        <button
          onClick={() => navigate('/aluno/diagnostico')}
          className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700"></div>

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10 bg-pattern"></div>

          {/* Content */}
          <div className="relative h-full flex flex-col items-center justify-center text-white p-8 text-center">
            <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-300">
              📝
            </div>
            <h2 className="text-3xl font-bold mb-3">Fazer Diagnóstico</h2>
            <p className="text-blue-100 text-lg mb-6 max-w-xs">
              Responda questões para conhecer seu nível e suas dificuldades
            </p>
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-lg transition font-semibold">
              Começar <span className="text-xl">→</span>
            </div>
          </div>
        </button>

        {/* Resultados */}
        <button
          onClick={() => navigate('/aluno/resultado')}
          className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-emerald-600 to-emerald-700"></div>

          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10 bg-pattern"></div>

          {/* Content */}
          <div className="relative h-full flex flex-col items-center justify-center text-white p-8 text-center">
            <div className="text-7xl mb-6 group-hover:scale-110 transition-transform duration-300">
              📊
            </div>
            <h2 className="text-3xl font-bold mb-3">Ver Resultados</h2>
            <p className="text-emerald-100 text-lg mb-6 max-w-xs">
              Acompanhe seu progresso e materiais de reforço
            </p>
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-lg transition font-semibold">
              Ver agora <span className="text-xl">→</span>
            </div>
          </div>
        </button>
      </div>

      {/* Info card */}
      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-6 shadow-sm">
        <div className="flex gap-4">
          <div className="text-3xl">💡</div>
          <div>
            <h3 className="font-bold text-amber-900 mb-2">Dica importante</h3>
            <p className="text-amber-800">
              Para melhorar seu aprendizado, responda o diagnóstico com atenção. Os resultados vão mostrar exatamente em quais habilidades você precisa se dedicar mais, com materiais de reforço selecionados especialmente para você.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
