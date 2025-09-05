import { useState } from 'react'
import Likes from './components/Likes'
import ControleNota from './components/ControleNota'
import Votacao from './components/Votacao'
import Carrinho from './components/Carrinho'
import ConversorTemperatura from './components/ConversorTemperatura'
import Progresso from './components/Progresso'
import './App.css'

function App() {
  const [atividadeAtiva, setAtividadeAtiva] = useState('likes')

  const atividades = {
    likes: { nome: 'Atividade 1 - Like/Deslike', componente: <Likes /> },
    controleNota: { nome: 'Atividade 2 - Controle de Nota', componente: <ControleNota /> },
    votacao: { nome: 'Atividade 3 - Votação de Opções', componente: <Votacao /> },
    carrinho: { nome: 'Atividade 4 - Controle de Carrinho', componente: <Carrinho /> },
    conversorTemp: { nome: 'Atividade 5 - Conversor de Temperatura', componente: <ConversorTemperatura /> },
    progresso: { nome: 'Atividade 6 - Barra de Progresso', componente: <Progresso /> }
  }

  return (
    <div className="container">
      <header className="cabecalho">
        <h1>📚 Atividades useState</h1>
        <p>Selecione uma atividade para visualizar:</p>
      </header>

      <nav className="navegacao">
        {Object.entries(atividades).map(([chave, atividade]) => (
          <button
            key={chave}
            className={`botao-atividade ${atividadeAtiva === chave ? 'ativo' : ''}`}
            onClick={() => setAtividadeAtiva(chave)}
          >
            {atividade.nome}
          </button>
        ))}
      </nav>

      <main className="conteudo-principal">
        <div className="card-atividade">
          <h2>{atividades[atividadeAtiva].nome}</h2>
          {atividades[atividadeAtiva].componente}
        </div>
      </main>
    </div>
  )
}

export default App