import { configureStore } from '@reduxjs/toolkit'
import favouritesReducer from './favouritesSlice'

// Lo store globale. La chiave "favourites" decide il nome
// con cui leggeremo i dati: state.favourites.list
export const store = configureStore({
  reducer: {
    favourites: favouritesReducer,
  },
})
