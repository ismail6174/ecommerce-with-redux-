import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./Slices/Basicslice.jsx";


export const store = configureStore({
    reducer: {
 productReducer,
    },

})