import { useState } from 'react'

function ControleNota() {
  const [nota, setNota] = useState('')
  const [nomeAluno, setNomeAluno] = useState('')

  const obterSituacao = () => {
    const notaNumero = parseFloat(nota)
    if (isNaN(notaNumero)) return null
    return notaNumero >= 7 ? 'Aprovado' : 'Reprovado'
  }

  const situacao = obterSituacao()

  return (
    <div className="atividade-container">
      <div className="input-section">
        <h3>Controle de Notas</h3>
        
        <div style={{ margin: '20px 0' }}>
          <input
            type="text"
            placeholder="Nome do aluno"
            className="input-campo"
            value={nomeAluno}
            onChange={(e) => setNomeAluno(e.target.value)}
          />
          <br />
          <input
            type="number"
            placeholder="Digite a nota (0-10)"
            className="input-campo"
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            min="0"
            max="10"
            step="0.1"
          />
        </div>

        {nomeAluno && situacao && (
          <div className={`resultado ${situacao.toLowerCase()}`}>
            {nomeAluno}: {situacao}
            <br />
            Nota: {nota}
          </div>
        )}
      </div>
    </div>
  )
}

export default ControleNota