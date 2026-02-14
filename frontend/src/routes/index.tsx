import { useEffect, useState } from 'react'
import './App.css'
import { createFileRoute } from '@tanstack/react-router'

type HealthResponse = {
  status: string
  service: string
}

export const Route = createFileRoute('/')({
  component: App,
})

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3333'

export function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadHealth = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/health/`)

        if (!response.ok) {
          throw new Error(`Request failed with ${response.status}`)
        }

        const data = (await response.json()) as HealthResponse
        setHealth(data)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unknown error'
        setError(message)
      }
    }

    loadHealth()
  }, [])

  return (
    <main className="app">
      <h1>Trelloff Starter</h1>
      <p>React frontend + Adonis.js backend</p>
      <section className="status-card">
        <h2>Backend status</h2>
        {health && <p className="ok">{health.service}: {health.status}</p>}
        {error && <p className="error">Failed to reach backend: {error}</p>}
        {!health && !error && <p>Checking API...</p>}
      </section>
      <p>API base URL: <code>{API_BASE_URL}</code></p>
    </main>
  )
}
