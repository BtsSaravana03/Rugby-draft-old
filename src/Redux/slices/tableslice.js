import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  TableArr: [],
};

export const tableslice = createSlice({
  name: "tableArr",
  initialState,
  reducers: {
    setCurrentTable: (state, action) => {
      state.TableArr = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setCurrentTable } = tableslice.actions;

export default tableslice.reducer;
