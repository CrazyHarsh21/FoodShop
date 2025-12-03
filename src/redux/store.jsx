import { configureStore } from "@reduxjs/toolkit";
import foodReducer from '../redux/createSlice'
export const store = configureStore({
    reducer : {
        food : foodReducer,
    }
})