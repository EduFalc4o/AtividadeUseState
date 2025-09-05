import { useState } from 'react'

function Progresso() {
  const [progresso, setProgresso] = useState(0)

  const aumentarProgresso = () => {
    if (progresso < 100) {
      setProgresso(progresso + 10)
    }
  }

  const diminuirProgresso = () => {
    if (progresso > 0) {
      setProgresso(progresso - 10)
    }
  }

  return (
    <div className="atividade-container">
      <div className="progresso-section">
        <h3>Barra de Progresso</h3>
        
        <div style={{ margin: '20px 0' }}>
          <p style={{ fontSize: '1.2rem', margin: '10px' }}>
            Progresso atual: <strong>{progresso}%</strong>
          </p>
          
          <div className="barra-progresso">
            <div 
              className="barra-progresso-preenchida"
              style={{ width: `${progresso}%` }}
            >
              {progresso > 0 && `${progresso}%`}
            </div>
          </div>
        </div>

        <div>
          <button className="botao-secundario" onClick={diminuirProgresso}>
            ➖ -10%
          </button>
          <button className="botao-primario" onClick={aumentarProgresso}>
            ➕ +10%
          </button>
        </div>
      </div>
    </div>
  )
}

export default Progresso