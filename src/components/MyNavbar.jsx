import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const MyNavbar = () => {
  // LEGGO dallo store: quanti preferiti ci sono?
  const favouritesCount = useSelector((state) => state.favourites.list.length)

  return (
    <Navbar bg="dark" data-bs-theme="dark" className="mb-4">
      <Container>
        {/* Logo e "Cerca" portano entrambi alla home */}
        <Navbar.Brand as={Link} to="/">
          Remote Jobs
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">
            Cerca
          </Nav.Link>
          <Nav.Link as={Link} to="/favourites">
            Preferiti ({favouritesCount})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default MyNavbar
