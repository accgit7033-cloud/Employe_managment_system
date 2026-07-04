import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { User_Api_For_Featch } from "../Axios";
import axios from "axios";
import { deleteuser } from "./UserDelete";
import { edit_user } from "./EditReducer.js";
const initialState = {
  pending: false,
  error: null,
  user_information: [],
};

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  try {
    const response = await User_Api_For_Featch.get(`/users`);
    if (response.status != 200) throw new Error("Server error");
    return response.data; // Becomes the action.payload on fulfillment
  } catch (error) {
    // Pass custom error messages to the rejected action
    return error.message;
  }
});

const user_slice = createSlice({
  name: "user_data",
  initialState,
  reducers: {
    set_pending_for_blank_details:(state,action)=>{
      state.pending=true
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state, action) => {
        ((state.pending = true), (state.error = null));
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        ((state.user_information = action.payload), (state.pending = false));
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.pending = true;
        state.error = action.payload;
      })
      .addCase(deleteuser.fulfilled, (state, action) => {
        const deletedId = action.payload;
        state.user_information = state.user_information.filter(
          (user) => user.id !== deletedId,
        );
      })
    
      },
});

export default user_slice.reducer;
export const {set_pending_for_blank_details} = user_slice.actions
