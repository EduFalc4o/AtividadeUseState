import { useState } from 'react'

function Likes() {
  const [curtidas, setCurtidas] = useState(0)
  const [naoCurtidas, setNaoCurtidas] = useState(0)

  const adicionarCurtida = () => {
    setCurtidas(curtidas + 1)
  }

  const adicionarNaoCurtida = () => {
    setNaoCurtidas(naoCurtidas + 1)
  }

  return (
    <div className="atividade-container">
      <div className="contador-section">
        <h3>Sistema de Curtidas</h3>
        
        <div style={{ margin: '20px 0' }}>
          <p style={{ fontSize: '1.2rem', margin: '10px' }}>
            👍 Curtidas: <strong>{curtidas}</strong>
          </p>
          <p style={{ fontSize: '1.2rem', margin: '10px' }}>
            👎 Não Curtidas: <strong>{naoCurtidas}</strong>
          </p>
        </div>

        <div>
          <button className="botao-primario" onClick={adicionarCurtida}>
            👍 Curtir
          </button>
          <button className="botao-secundario" onClick={adicionarNaoCurtida}>
            👎 Não Curtir
          </button>
        </div>
      </div>
    </div>
  )
}

export default Likes