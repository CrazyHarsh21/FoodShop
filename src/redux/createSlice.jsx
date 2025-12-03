import { createSlice } from "@reduxjs/toolkit";

const foodDetails = createSlice({
    name : 'food',
    initialState : {
        searchData : [],
        addToCart : [],
    },
    reducers : {
        searchItem : (state,action) => {
            state.searchData = action.payload;
        },
        addToCartItem : (state, action) => {
            const existItem = state.addToCart.find(item => item.id === action.payload.id)
            if (existItem) {
               state.addToCart = state.addToCart.map(item => item.id === action.payload.id ? {...item, qty:item.qty + 1} : item)
            }else{
            state.addToCart.push({ ...action.payload, qty: 1 });
            }
        },
        DeleteAddToCartItem : (state, action) => {
            state.addToCart = state.addToCart.filter(item => item.id !== action.payload)
        },
        increamentQty : (state,action) => {
            state.addToCart = state.addToCart.map(item => item.id === action.payload ? {...item, qty:item.qty + 1}:item)
        },
        decreamentQty : (state,action) => {
            const existItem = state.addToCart.find(item => item.id === action.payload)
            if (existItem.qty > 1) {
            state.addToCart = state.addToCart.map(item => item.id === action.payload ? {...item, qty:item.qty - 1}:item) 
            }
        }
    }
})

export default foodDetails.reducer
export const {searchItem, addToCartItem , DeleteAddToCartItem, increamentQty, decreamentQty} = foodDetails.actions