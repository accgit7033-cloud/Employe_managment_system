import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  id: "",
};

export const deleteuser = createAsyncThunk(
  "users/deleteUser",
  async (id) => {
    const response = await fetch(
      `https://fakestoreapi.com/users/${id}`,
      {
        method: "DELETE",
      }
    );
    if (!response.ok) throw new Error("Server error");
    return id; // IMPORTANT
  }
);

const delete_slice = createSlice({
  name: "delete_data",
  initialState,
  reducers: {
    id_setter_for_delete: (state, action) => {
      state.id = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteuser.pending, (state, action) => {
         console.log('pendingg hai');
         
    }).addCase(deleteuser.fulfilled, (state, action) => {
   const deletedId = action.payload;
  //  state.user_information = state.user_information.filter(
  //   (user) => user.id !== deletedId
  // );
      }).addCase(deleteuser.rejected, (state, action) => {
         console.log('reject ho gya hai');
         
        console.log(action);
      });
  },
});

export default delete_slice.reducer;
export const { id_setter_for_delete } = delete_slice.actions;
