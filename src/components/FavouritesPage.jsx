import { Container, Alert } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import JobRow from './JobRow'

const FavouritesPage = () => {
  // LEGGO la lista dei preferiti direttamente dallo store: niente fetch, niente props
  const favourites = useSelector((state) => state.favourites.list)

  return (
    <Container>
      <h1 className="mb-3">I tuoi preferiti</h1>
      {favourites.length === 0 ? (
        <Alert variant="info">Non hai ancora aggiunto preferiti. Clicca sulla ☆ di un'offerta!</Alert>
      ) : (
        favourites.map((job) => <JobRow key={job._id} job={job} />)
      )}
    </Container>
  )
}

export default FavouritesPage
