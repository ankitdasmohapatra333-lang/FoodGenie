//fetch cart
//Additems
//update quantity
//remove items
//handle loading and errors

import api from "../../utils/api";
import {
    cartRequest,
    cartSuccess,
    cartFail,
    addToCart,
    removeFromCart,
    clearCart,
    clearErrors,
    saveDeliveryInfo
} from "../slices/cartSlice";

// Fetch Cart
export const fetchCart = () => async (dispatch) => {
    try {
        dispatch(cartRequest())
        const { data } = await api.get("/v1/eats/cart/get-cart")
        dispatch(cartSuccess(data.data))
        console.log("CART API", data.data)
    } catch (error) {
        dispatch(cartFail(error.response?.data?.message))
    }
}

// Add Item to Cart
export const addItemToCart = (foodItemId, restaurantId, quantity) => async (dispatch,getState) => {
    try {
        dispatch(cartRequest())
        const { user } = getState().user;
        const { data } = await api.post("/v1/eats/cart/add-to-cart", { 
            userId:user._id,
            foodItemId,
            restautrantId,
            quantity 
        })
        dispatch(addToCart(data.cart))
    } catch (error) {
        dispatch(cartFail(error.response?.data?.message))
    }
}

// Update Cart Item Quantity
export const updateCartQuantity = (foodItemId, quantity) => async (dispatch, getState) => {
    try {
        const { user } = getState().user;
        const { data } = await api.post("/v1/eats/cart/update-cart-item", { 
            userId:user._id,
            foodItemId,
            quantity 
        })
        dispatch(updateCartSuccess(data.cart))
    } catch (error) {
        dispatch(cartFail(error.response?.data?.message))
    }
}
// Remove Item from Cart
export const removeItemFromCart = (foodItemId) => async (dispatch, getState) => {
    try {
        const { user } = getState().user;
        const { data } = await api.post("/v1/eats/cart/delete-cart-item", { 
            data:{
                userId:user._id,
                foodItemId
            }
        })
        dispatch(removeCartSuccess(data))
    } catch (error) {
        dispatch(cartFail(error.response?.data?.message))
    }
}

// // Save Delivery Info
// export const saveDeliveryInfoAction = (deliveryData) => async (dispatch) => {
//     dispatch(saveDeliveryInfo(deliveryData))
// }

// // Clear Cart
// export const clearCartAction = () => async (dispatch) => {
//     dispatch(clearCart())
// }

// // Clear Errors
// export const clearCartErrors = () => async (dispatch) => {
//     dispatch(clearErrors())
// }