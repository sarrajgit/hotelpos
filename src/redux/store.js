import { configureStore } from "@reduxjs/toolkit";
import cardSlice from './slices/cartSlice'

export const store = configureStore({
    reducer:{
        cart:cardSlice
    },

    
})

export default store