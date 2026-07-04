import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { User_Api_For_Featch } from "../Axios";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./UserDetails.js";

const initialState ={
  save_has_done:false
}




export const addUserData = createAsyncThunk(
  'users/fetchUsers',
  async (userdata) => {
    try {
      const response = await User_Api_For_Featch.post(`/users`,userdata);
      console.log(response);
      if (response.status!=201) throw new Error('Server error');
      // return  response.data // Becomes the action.payload on fulfillment
    } catch (error) {
      // Pass custom error messages to the rejected action
      return(error.message);
    }
  }
);


const submit_user_data = createSlice({
    name:"user_data",
    initialState,
    reducers:{
      againfetch:(state,action)=>{
        const dispatch =useDispatch()
        dispatch(fetchUsers())
      }
    },
    extraReducers:(builder)=>{
        builder.addCase(addUserData.pending, (state,action)=>{
           console.log(action);
           
        })
       .addCase(addUserData.fulfilled, (state,action)=>{
        state.save_has_done = true;
         
        })
       .addCase(addUserData.rejected, (state,action)=>{
       
        console.log(action);
        })
    }
})

export default submit_user_data.reducer;
export const {againfetch} = submit_user_data.actions