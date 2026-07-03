import {createSlice} from "@reduxjs/toolkit"

const initialState ={
    user:null,
    loading:false,
    isAuthenticated:false,
    error:null,
    isUpdate:false,
    message:null,
    success:null,
}

const userSlice = createSlice({
    name:"user",
    initialState,
    reduceers:{
        //login, register, load
        userRequest:(state) =>{
            state.loading=true;
            state.isAuthenticated=false;

        },
        userSuccess:(state,action) =>{
            state.loading=false;
            state.isAuthenticated=true;
            state.user=action.payload //stores the data
        },
        userFail:(state,action) =>{
            state.loading=false;
            state.isAuthenticated=false;
            state.user=null;
            state.error=action.payload

        },

        //logout
        logoutSuccess:(state) =>{
            state.loading=false,
            state.isAuthenticated=false;
            state.user=null
        },
        logoutFail:(state,action) =>{
            state.error=action.payload
        },
        //update profile/password
        updateRequest:(state) =>{
            state.loading=true
        },
        updateSuccess:(state,action) =>{
            state.loading=false;
            state.isUpdated=action.payload
        },
        updateFail:(state,action) =>{
            state.loading=false
            state.error=action.payload

        },
        updateReset:(state) =>{
            state.isUpdated=false

        },
        clearErroes:(state) =>{
            state.error=null
        }

    }
})


export const{
    userRequest,userSuccess,
    userFail,logoutSuccess,updateFail,updateRequest,updateSuccess,updateReset,clearErroes
} = userSlice.actions

export default userSlice.reducer