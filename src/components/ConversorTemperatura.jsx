import { useState } from 'react'

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState('')

  const calcularFahrenheit = () => {
    const celsiusNumero = parseFloat(celsius)
    if (isNaN(celsiusNumero)) return null
    return (celsiusNumero * 9/5) + 32
  }

  const fahrenheit = calcularFahrenheit()

  return (
    <div className="atividade-container">
      <div className="conversor-section">
        <h3>Conversor de Temperatura</h3>
        
        <div style={{ margin: '20px 0' }}>
          <input
            type="number"
            placeholder="Digite a temperatura em °C"
            className="input-campo"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value)}
            step="0.1"
          />
        </div>

        {fahrenheit !== null && (
          <div className="resultado">
            <p style={{ fontSize: '1.2rem' }}>
              {celsius}°C = <strong>{fahrenheit.toFixed(1)}°F</strong>
            </p>
          </div>
        )}

        <div style={{ marginTop: '20px', fontSize: '0.9rem', color: '#666' }}>
          <p>Fórmula: (°C × 9/5) + 32 = °F</p>
        </div>
      </div>
    </div>
  )
}

export default ConversorTemperatura