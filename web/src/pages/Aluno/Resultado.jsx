import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../../api'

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

  if (loading) return <div className="text-center py-12">Carregando resultados...</div>

  if (resultado?.sem_respostas) {
    return (
      <div className="space-y-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h2 className="text-2xl font-bold text-yellow-900 mb-2">Nenhuma resposta</h2>
          <p className="text-yellow-800 mb-6">Você ainda não respondeu o diagnóstico.</p>
          <button
            onClick={() => navigate('/aluno/diagnostico')}
            className="bg-yellow-600 hover:bg-yellow-700 text-white font-bold py-2 px-6 rounded-lg transition"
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
    <div className="space-y-6">
      {/* Score */}
      <div className={`${parabenizar ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-azul to-azul-escuro'} text-white rounded-xl shadow-lg p-8`}>
        <div className="text-center">
          <div className="text-6xl font-bold mb-2">{acertos}/{total}</div>
          <p className="text-lg mb-6">Questões acertadas</p>
          <div className="w-full bg-white bg-opacity-30 rounded-full h-3">
            <div
              className={`h-3 rounded-full ${parabenizar ? 'bg-white' : 'bg-yellow-300'}`}
              style={{ width: `${percentual}%` }}
            ></div>
          </div>
          <p className="mt-4 text-lg font-semibold">{percentual}%</p>
        </div>

        {parabenizar && (
          <div className="text-center mt-6">
            <div className="text-5xl mb-2">🎉</div>
            <p className="text-xl font-bold">Parabéns!</p>
            <p className="text-green-100">Você acertou todas as questões!</p>
          </div>
        )}
      </div>

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {erro}
        </div>
      )}

      {/* Habilidades com dificuldade */}
      {blocos && blocos.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-azul">Habilidades para desenvolver</h2>

          {blocos.map((bloco) => (
            <div key={bloco.habilidade.id} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <div className="mb-4">
                <h3 className="font-bold text-lg text-gray-800">{bloco.habilidade.codigo}</h3>
                <p className="text-gray-600 text-sm">{bloco.habilidade.descricao}</p>
              </div>

              {/* Reforços */}
              {bloco.reforcos.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-800 mb-3">📚 Materiais de reforço:</h4>
                  <div className="space-y-2">
                    {bloco.reforcos.map((reforco) => (
                      <a
                        key={reforco.id}
                        href={reforco.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block p-3 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition"
                      >
                        <div className="font-semibold text-azul">{reforco.titulo}</div>
                        <div className="text-sm text-gray-600">{reforco.habilidade.codigo}</div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {bloco.reforcos.length === 0 && (
                <p className="text-sm text-gray-500 italic">Nenhum material de reforço disponível no momento.</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Botões */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/aluno/diagnostico')}
          className="flex-1 bg-azul hover:bg-azul-escuro text-white font-bold py-3 rounded-lg transition"
        >
          Fazer diagnóstico novamente
        </button>
        <button
          onClick={() => navigate('/aluno')}
          className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 rounded-lg transition"
        >
          Voltar
        </button>
      </div>
    </div>
  )
}
