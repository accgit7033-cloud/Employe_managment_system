import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employe_data: [],
  loading: "false",
  employe_page_loading: false,
  employe_id: [],
};

const best_employe_slice = createSlice({
  name: "best_employe",
  initialState,
  reducers: {
    add_employe_to_best_employe_list: (state, action) => {
      if (Array.isArray(action.payload)) {
        state.employe_data = action.payload;
        return;
      }

      const exists = state.employe_data.some(
        (item) => item.id === action.payload.id,
      );

      if (!exists) {
        state.employe_data.push(action.payload);
      }
      const exits = state.employe_data.some(
        (item) => item.id == action.payload.id,
      );
      if (!exits) state.employe_data.push(action.payload);
    },
    employe_page_loader_open: (state, action) => {
      state.employe_page_loading = true;
    },
    employe_page_loader_close: (state, action) => {
      state.employe_page_loading = false;
    },
    set_employe_id: (state, action) => {
      const exits = state.employe_id.some((item) => item === action.payload);
      if (!exits) state.employe_id.push(action.payload);
    },
  },
});

export const {
  add_employe_to_best_employe_list,
  employe_page_loader_open,
  employe_page_loader_close,
  set_employe_id,
} = best_employe_slice.actions;
export default best_employe_slice.reducer;
