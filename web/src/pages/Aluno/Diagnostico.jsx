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

  if (loading) return <div className="text-center py-12">Carregando questões...</div>

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-azul mb-2">Diagnóstico</h1>
        <p className="text-gray-600">Responda todas as questões</p>
      </div>

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {erro}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {questoes.map((questao, idx) => (
          <div key={questao.id} className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-azul">
            <div className="flex items-start gap-4 mb-4">
              <span className="bg-azul text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0">
                {idx + 1}
              </span>
              <h3 className="text-lg font-semibold text-gray-800 mt-1">
                {questao.enunciado}
              </h3>
            </div>

            <div className="space-y-3 ml-12">
              {['A', 'B', 'C', 'D'].map(letra => {
                const alternativa = questao[`alternativa_${letra.toLowerCase()}`]
                return (
                  <label key={letra} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="radio"
                      name={`questao_${questao.id}`}
                      value={letra}
                      checked={respostas[questao.id] === letra}
                      onChange={() => handleResposta(questao.id, letra)}
                      className="w-4 h-4 text-azul"
                    />
                    <span className="font-semibold text-azul w-6">{letra}.</span>
                    <span className="text-gray-700">{alternativa}</span>
                  </label>
                )
              })}
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={enviando}
          className="w-full bg-azul hover:bg-azul-escuro text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
        >
          {enviando ? 'Enviando...' : 'Enviar respostas'}
        </button>
      </form>
    </div>
  )
}
