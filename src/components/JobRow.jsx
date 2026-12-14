import { Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addFavourite, removeFavourite } from '../redux/favouritesSlice'

// Una riga della lista: stellina + azienda + titolo.
// Riceve il job via props e la usano Home, CompanyPage e FavouritesPage.
const JobRow = ({ job }) => {
  // LEGGO: questo job è già tra i preferiti?
  const isFavourite = useSelector((state) =>
    state.favourites.list.some((fav) => fav._id === job._id),
  )
  // SCRIVO: prendo la funzione dispatch
  const dispatch = useDispatch()

  const toggleFavourite = () => {
    if (isFavourite) {
      dispatch(removeFavourite(job._id))
    } else {
      dispatch(addFavourite(job))
    }
  }

  return (
    <Row className="border rounded mx-0 mb-3 p-3 align-items-center">
      <Col xs={6} className="d-flex align-items-center gap-2">
        <span
          onClick={toggleFavourite}
          style={{ cursor: 'pointer', color: '#f0ad00', fontSize: '1.3rem' }}
          title={isFavourite ? 'Rimuovi dai preferiti' : 'Aggiungi ai preferiti'}
        >
          {isFavourite ? '★' : '☆'}
        </span>
        {/* encodeURIComponent: nomi come "Robots & Pencils" hanno caratteri speciali */}
        <Link to={`/company/${encodeURIComponent(job.company_name)}`}>{job.company_name}</Link>
      </Col>
      <Col xs={6}>
        {/* L'offerta apre il sito originale in una nuova scheda */}
        <a href={job.url} target="_blank" rel="noreferrer">
          {job.title}
        </a>
      </Col>
    </Row>
  )
}

export default JobRow
