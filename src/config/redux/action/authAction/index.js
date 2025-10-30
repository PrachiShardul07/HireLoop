//authAction/index.js
import {clientServer} from "@/config";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { use } from "react";
//const { loginUser, registerUser } = require("../../../actions/authAction");
//import { loginUser, registerUser } from "../../action/authAction";

export const loginUser = createAsyncThunk(
    "user/login",
    async (user, thunkAPI) => {
        try{
            const response = await clientServer.post(`/login`, {
                email: user.email,
                password: user.password
            });
            if(response.data.token){
                localStorage.setItem("token", response.data.token)

            } else{
                return thunkAPI.rejectWithValue({
                    message: "token not provided"
                });
            }

            return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: error.message }
      );
    }
  }
)

 export const registerUser = createAsyncThunk(
  "user/register",
  async (user, thunkAPI) => {
    try {
      const response = await clientServer.post("/register", {
        username: user.username,
        password: user.password,
        email: user.email,
        name: user.name,
      });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

     
      return thunkAPI.fulfillWithValue(response.data);
    } catch (error) {
     
      const message =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        "Registration failed";
      return thunkAPI.rejectWithValue({ message });
    }
  }
);

export const getAboutUser = createAsyncThunk(
    "user/getAboutUser",
    async (user, thunkAPI) => {
        try{
            const response = await clientServer.get("/get_user_and_profile", {
                params: {
                    token: user.token
                }
            })
return thunkAPI.fulfillWithValue(response.data)

        } catch(error){
            return thunkAPI.rejectWithValue(error.response.data)
        }
    }
)

export const getAllUsers = createAsyncThunk(
  "users/getAllUsers",
  async(_, thunkAPI) => {
 try{
  const response = await clientServer.get("/user/get_all_users")

  return thunkAPI.fulfillWithValue(response.data)
 }  catch(error){
  return thunkAPI.rejectWithValue(error.response.data)
 }
  }
)