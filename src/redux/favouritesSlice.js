import { createSlice } from '@reduxjs/toolkit'

// La "fetta" dello store dedicata ai preferiti.
// Nello store finale sarà: state.favourites.list
const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {
    list: [], // qui dentro salviamo gli oggetti job interi
  },
  reducers: {
    // action.payload = l'oggetto job da aggiungere
    addFavourite: (state, action) => {
      // sembra una mutazione, ma grazie a Immer viene creato un nuovo stato
      state.list.push(action.payload)
    },
    // action.payload = l'_id del job da togliere
    removeFavourite: (state, action) => {
      state.list = state.list.filter((job) => job._id !== action.payload)
    },
  },
})

// createSlice genera da solo gli action creator:
// addFavourite(job)   -> { type: 'favourites/addFavourite', payload: job }
// removeFavourite(id) -> { type: 'favourites/removeFavourite', payload: id }
export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
