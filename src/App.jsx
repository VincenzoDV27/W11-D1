import { Routes, Route } from 'react-router-dom'
import MyNavbar from './components/MyNavbar'
import Home from './components/Home'
import CompanyPage from './components/CompanyPage'
import FavouritesPage from './components/FavouritesPage'

function App() {
  return (
    <>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/company/:companyName" element={<CompanyPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Routes>
    </>
  )
}

export default App
