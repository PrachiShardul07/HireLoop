//authReducer.js
//import { register } from "next/dist/next-devtools/userspace/pages/pages-dev-overlay-setup";

import { createSlice } from "@reduxjs/toolkit";
//const { connection } = require("next/server");
import { getAboutUser, getAllUsers, loginUser, registerUser } from "../../action/authAction";




const initialState = {
    user: null,
    isError: false,
    isSuccess: false,
    isLoading: false,
    loggedIn: false,
    message: "",
    isTokenThere: false,
    profileFetched: false,
    connections: [],
    connectionrequest: [], 
    all_users : [],
    all_profiles_fetched: false

}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        reset: () => initialState,
        handleLoginUser: (state) => {
            state.message = "hello"
        },
        emptyMessage: (state)=> {
            state.message = ""
        },
        setTokenIsThere: (state) => {
            state.isTokenThere = true
        },
        setTokenIsNotThere: (state) => {
            state.isTokenThere = false
        }
    },

    extraReducers: (builder) => {
        builder.addCase(loginUser.pending, (state) => {
            state.isLoading = true
            state.message = "Knowing the door...."
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = true;
            state.loggedIn = true;
            state.message = " Login is successful"  
        })
        .addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.message = action.payload
        })
        /*.addCase(registerUser.pending, (state) => {
            state.isError = true
            state.message = "Registering you..."
        })

        .addCase(registerUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = true; 
            state.loggedIn = true;
            state.message = "Registration is Successful, Please Login in";

        })
    .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload.message; 

     })*/


.addCase(registerUser.pending, (state) => {
  state.isLoading = true;
  state.isError = false;
  state.message = "Registering you...";
})

.addCase(registerUser.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isError = false;
  state.isSuccess = true;
  state.loggedIn = true;
  state.message = "Registration is Successful, Please Login in"; 
})

.addCase(registerUser.rejected, (state, action) => {
  state.isLoading = false;
  state.isError = true;
  state.message = action.payload?.message || "Registration failed";
})

.addCase(getAboutUser.fulfilled, (state, action) => {
    state.isLoading = false;
    state.isError = false;
    state.profileFetched =true;
    state.user = action.payload.profile
})

.addCase(getAllUsers.fulfilled,(state, action) => {
    state.isLoading = false;
    state.isError = false;
    state.all_profiles_fetched = true;
    state.all_users = action.payload.profiles
})
    }
})


export const {reset, emptyMessage, setTokenIsThere, setTokenIsNotThere} = authSlice.actions;
export default authSlice.reducer;


