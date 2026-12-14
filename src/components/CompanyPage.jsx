import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Container, Spinner, Alert } from 'react-bootstrap'
import JobRow from './JobRow'

const BASE_URL = 'https://strive-benchmark.herokuapp.com/api/jobs?company='

const CompanyPage = () => {
  // Il nome dell'azienda arriva dall'URL: /company/:companyName
  const { companyName } = useParams()
  const [jobs, setJobs] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  // Rifaccio la fetch ogni volta che cambia l'azienda nell'URL
  useEffect(() => {
    const getJobs = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(BASE_URL + encodeURIComponent(companyName))
        if (!response.ok) throw new Error('Errore nel recupero delle offerte')
        const { data } = await response.json()
        setJobs(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    getJobs()
  }, [companyName])

  return (
    <Container>
      <h1 className="mb-3">Offerte di {companyName}</h1>
      {isLoading && <Spinner animation="border" variant="primary" />}
      {error && <Alert variant="danger">{error}</Alert>}
      {jobs.map((job) => (
        <JobRow key={job._id} job={job} />
      ))}
    </Container>
  )
}

export default CompanyPage
