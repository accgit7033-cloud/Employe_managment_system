import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { User_Api_For_Featch } from "../Axios";

const initialState = {
  id: "",
};

export const edit_user = createAsyncThunk(
  "user/editUsers",
  async ({id, userdata}) => {
    try {
      const response = await User_Api_For_Featch({
        url: `/users/${id}`,
        method: "PUT",
        data: userdata,
      });
      console.log(response);
      //   if (response.status!=201) throw new Error('Server error');
      return response.data; // Becomes the action.payload on fulfillment
    } catch (error) {
      // Pass custom error messages to the rejected action
      return error.message;
    }
  },
);

const edit_slice = createSlice({
  name: "edit_user_list_from_employe_list",
  initialState,
  reducers: {
    id_setter_for_edit_list: (state, action) => {
      console.log("id setter kam kr rha hai ");

      console.log(action);
      state.id = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(edit_user.pending, (state, action) => {
        console.log(action);
      })
      .addCase(edit_user.rejected, (state, action) => {
        console.log(action);
      }) .addCase(edit_user.fulfilled, (state, action) => {
      
      });
  },
});

export const { id_setter_for_edit_list } = edit_slice.actions;
export default edit_slice.reducer;
