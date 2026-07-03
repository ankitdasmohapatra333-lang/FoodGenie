//store cart items
//track retaurant info
//handleloading errors
//update cart when user adds/remove items
//store delivery details

//import {createSlice} from "@reduxjs/toolkit"

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    cartItems: [],
    restaurant: {},
    loading: false,
    error: null
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        cartRequest: (state) => {
            state.loading = true
        },
        cartSuccess: (state, action) => {
            state.loading = false
            state.cartItems = action.payload.cartItems
            state.restaurant = action.payload.restaurant
        },
        cartFail: (state, action) => {
            state.loading = false
            state.error = action.payload
        },
        addToCart: (state, action) => {
            state.cartItems.push(action.payload)
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                (item) => item._id !== action.payload
            )
        },
        clearCart: (state) => {
            state.cartItems = []
            state.restaurant = {}
        },
        clearErrors: (state) => {
            state.error = null
        },
        saveDeliveryInfo:(state,action) =>{
            state.deliveryInfo=action.payload
        }
    }
})

export const {
    cartRequest,
    cartSuccess,
    cartFail,
    addToCart,
    removeFromCart,
    clearCart,
    clearErrors,
    saveDeliveryInfo
} = cartSlice.actions

export default cartSlice.reducer