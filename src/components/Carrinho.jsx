import { useState } from 'react'

function Carrinho() {
  const [quantidade, setQuantidade] = useState(1)
  const valorUnitario = 50.00

  const aumentarQuantidade = () => {
    setQuantidade(quantidade + 1)
  }

  const diminuirQuantidade = () => {
    if (quantidade > 1) {
      setQuantidade(quantidade - 1)
    }
  }

  const valorTotal = quantidade * valorUnitario

  return (
    <div className="atividade-container">
      <div className="carrinho-section">
        <h3>Carrinho de Compras</h3>
        
        <div style={{ margin: '20px 0' }}>
          <p style={{ fontSize: '1.1rem', margin: '10px' }}>
            Valor unitário: R$ {valorUnitario.toFixed(2)}
          </p>
          <p style={{ fontSize: '1.2rem', margin: '10px' }}>
            Quantidade: <strong>{quantidade}</strong>
          </p>
          <p style={{ fontSize: '1.4rem', margin: '15px', fontWeight: 'bold', color: '#4CAF50' }}>
            Valor Total: R$ {valorTotal.toFixed(2)}
          </p>
        </div>

        <div>
          <button className="botao-secundario" onClick={diminuirQuantidade}>
            ➖ Diminuir
          </button>
          <button className="botao-primario" onClick={aumentarQuantidade}>
            ➕ Aumentar
          </button>
        </div>
      </div>
    </div>
  )
}

export default Carrinho