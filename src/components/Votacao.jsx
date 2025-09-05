import { useState } from 'react'

function Votacao() {
  const [opcaoA, setOpcaoA] = useState(0)
  const [opcaoB, setOpcaoB] = useState(0)
  const [opcaoC, setOpcaoC] = useState(0)

  const votarOpcaoA = () => setOpcaoA(opcaoA + 1)
  const votarOpcaoB = () => setOpcaoB(opcaoB + 1)
  const votarOpcaoC = () => setOpcaoC(opcaoC + 1)

  const totalVotos = opcaoA + opcaoB + opcaoC

  return (
    <div className="atividade-container">
      <div className="votacao-section">
        <h3>Sistema de Votação</h3>
        
        <div style={{ margin: '20px 0' }}>
          <h4>Placar de Votos:</h4>
          <p style={{ margin: '10px', fontSize: '1.1rem' }}>
            🔴 Opção A: <strong>{opcaoA}</strong> votos
          </p>
          <p style={{ margin: '10px', fontSize: '1.1rem' }}>
            🔵 Opção B: <strong>{opcaoB}</strong> votos  
          </p>
          <p style={{ margin: '10px', fontSize: '1.1rem' }}>
            🟢 Opção C: <strong>{opcaoC}</strong> votos
          </p>
          <p style={{ margin: '15px 0', fontSize: '1.2rem', fontWeight: 'bold' }}>
            Total: {totalVotos} votos
          </p>
        </div>

        <div>
          <button className="botao-primario" onClick={votarOpcaoA}>
            Votar na Opção A
          </button>
          <button className="botao-primario" onClick={votarOpcaoB}>
            Votar na Opção B
          </button>
          <button className="botao-primario" onClick={votarOpcaoC}>
            Votar na Opção C
          </button>
        </div>
      </div>
    </div>
  )
}

export default Votacao