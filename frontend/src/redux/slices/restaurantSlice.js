import {createSlice} from "@reduxjs/toolkit";
// import {createRestaurant, getRestaurant} from "../../../../backend/controllers/restaurantController";
// import restaurant from "../../../../backend/models/restaurant";

//initial state
const initialState = {
    restaurants:[],
    count:0,
    loading:false,
    error:null,
    showVegOnly:false,
    pureVegRestaurantsCount:0,
    creating:false,
    createError:null,
    deleting:false,
    deleteError:null,
}

const restaurantSlice = createSlice({
    name:"retaurants",
    initialState,
    reducers:
    {
        //get
        getRestaurentsRequest:(state)=>{
            state.loading = true
        },
        getRestaurantsSuccess:(state,action)=>{
            state.loading=false  // stop loading,
            state.restaurants = action.payload.restaurants, //store restaurants list
            state.count = action.payload.count;
        },
        getRestaurantsFail:(state,action)=>{
            state.loading=false,
            state.error = action.payload

        },

        //create
        createRestaurantRequest:(state)=>{
            state.creating=true
        },
        createRestaurantSuccess:(state,action)=>{
            state.creating=false,
            state.restaurants.push(action,payload),
            state.count += 1
        },
        createRetaurantFail:(state,action)=>{
            state.creating=false,
            state.createError = action.payload
        },

        //delete
        deleteRestaurantRequest:(state)=>{
            state.deleting=true
        },
        deleteRestaurantSuccess:(state,action)=>{
            state.deleting=false,
            state.retaurants = state.restaurants.filter(
                (restaurant) => restaurant._id !== action.payload
            )
            state.count -= 1
        },
        deleteRetaurantFail:(state,action)=>{
            state.deleting=false,
            state.deleteError = action.payload
        },

        //sort by ratings
        sortByRatings:(state)=>{
            state.restaurants.sort((a,b) => b.ratings - a.ratings)
        },

        //sort by reviews
        sortByReviews:(state)=>{
            state.restaurants.sort((a,b) => b.numOfReviews - a.numOfReviews)
        },

        //toggle
        toggleVegOnly:(state)=>{
            state.showVegOnly = !state.showVegOnly
        },
        clearError:(state)=>{
            state.error=null
        }

    }

})

export const {

    getRestaurentsRequest,
    getRestaurantsSuccess,
    getRestaurantsFail,

    createRestaurantRequest,
    createRestaurantSuccess,
    createRetaurantFail,

    deleteRestaurantRequest,
    deleteRestaurantSuccess,
    deleteRetaurantFail,

    sortByRatings,
    sortByReviews,
    toggleVegOnly,
    clearError
} = restaurantSlice.actions

export default restaurantSlice.reducer