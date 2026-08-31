import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  TeamDetails: [],
};

export const teamDetailsSlice = createSlice({
  name: "teamDetails",
  initialState,
  reducers: {
    setCurrentTeamDetail: (state, action) => {
      state.TeamDetails = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setCurrentTeamDetail } = teamDetailsSlice.actions;

export default teamDetailsSlice.reducer;
