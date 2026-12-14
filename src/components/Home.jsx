import { useState } from 'react'
import { Container, Form, Spinner, Alert } from 'react-bootstrap'
import JobRow from './JobRow'

const BASE_URL = 'https://strive-benchmark.herokuapp.com/api/jobs?search='

const Home = () => {
  // Stato LOCALE: i risultati servono solo a questa pagina, non a Redux
  const [query, setQuery] = useState('')
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)
    try {
      const response = await fetch(BASE_URL + encodeURIComponent(query) + '&limit=20')
      if (!response.ok) throw new Error('Errore nel recupero delle offerte')
      const { data } = await response.json() // l'API risponde con { data: [...] }
      setJobs(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Container>
      <h1 className="mb-3">Cerca un lavoro da remoto</h1>
      <Form onSubmit={handleSubmit} className="mb-4">
        <Form.Control
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="es. front-end, react, designer... e premi Invio"
        />
      </Form>

      {isLoading && <Spinner animation="border" variant="primary" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {jobs.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </Container>
  )
}

export default Home
