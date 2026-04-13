import { useState } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) throw new Error('Erro na requisição HTTP')
      const result = await response.json()
      setData(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>Comunicação Web com React</h1>

      <section className="explanation">
        <h2>Modelo Cliente-Servidor</h2>
        <p>O modelo Cliente-Servidor é uma arquitetura onde o cliente (navegador) faz requisições HTTP para um servidor. O servidor processa a solicitação e retorna os dados. Neste projeto usamos a Fetch API para consumir uma API REST pública.</p>
      </section>

      <button onClick={fetchData} disabled={loading}>
        {loading ? 'Carregando...' : 'Carregar Dados da API'}
      </button>

      {loading && <p className="loading">Carregando...</p>}

      {error && <p className="error">Erro: {error}</p>}

      {data ? (
        <div className="data-container">
          {data.map(user => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Cidade:</strong> {user.address.city}</p>
              <p><strong>Empresa:</strong> {user.company.name}</p>
            </div>
          ))}
        </div>
      ) : (
        !loading && !error && <p className="initial">Clique no botão para carregar os dados dos usuários.</p>
      )}
    </div>
  )
}

export default App