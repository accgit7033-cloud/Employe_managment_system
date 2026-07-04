import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  openEmployepopup: false,
  opendeletepopup: false,
};

const EmployesReducers = createSlice({
  name: "Employe_adder",
  initialState,
  reducers: {
    openForm: (state, action) => {
      state.openEmployepopup = action.payload ?? true;
    },
    closeFrom: (state, action) => {
      state.openEmployepopup = false;
    },
    openPopUp: (state, action) => {
      state.opendeletepopup = action.payload ?? true;
    },
    deletePopUp: (state, action) => {
      state.opendeletepopup = false;
    },
  },
});


export const { closeFrom, openForm,openPopUp,deletePopUp } = EmployesReducers.actions;
export default EmployesReducers.reducer;
