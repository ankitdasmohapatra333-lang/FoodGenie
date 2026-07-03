import api from"../../utils/api"

import{
    getRestaurentsRequest,
    getRestaurantsSuccess,
    getRestaurantsFail,

    createRestaurantRequest,
    createRestaurantSuccess,
    createRetaurantFail,

    deleteRestaurantRequest,
    deleteRestaurantSuccess,
    deleteRetaurantFail,

} from "../slices/restaurantSlice"

//get
export const getRestaurants = (keyword="") => async(dispatch) =>{
    try{
        dispatch(getRestaurentsRequest());
        const{data} = await api.get(`/v1/eats/stores?keyword=${keyword}`);
        dispatch(getRestaurantsSuccess({
            restaurants:data.restaurants,
            count:data.count,
        }))
    }catch(error){
        dispatch(getRestaurantsFail(error.response?.data?.message || error.message))
    }
    
}

//create
export const createRestaurant = (restaurantData) => async(dispatch) =>{
    try{
        dispatch(createRestaurantRequest())

        const {data} = await api.post("/v1/eats/stores",restaurantData);

        dispatch(createRestaurantSuccess(data.data));

    }
    catch(error){
        dispatch(createRetaurantFail(error.response?.data?.message || error.message))
    }
}

//delete
export const deleteRestaurant = (id) => async(dispatch) =>{
    try{
        dispatch(deleteRestaurantRequest());

        await api.delete(`/v1/eats/stores/${id}`);
        
        dispatch(deleteRestaurantSuccess(id));
    }
    catch(error){
        dispatch(deleteRestaurantsFail(error.response?.data?.message || error.message))
    }
    
}