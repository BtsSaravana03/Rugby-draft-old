import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  CoachArr: [],
  CurrentCoachName: " ",
  CurrentCoachUrl: " ",
  CurrentCoachTeamID: "",
};

export const coachSlice = createSlice({
  name: "coachArr",
  initialState,
  reducers: {
    setCurrentCoaches: (state, action) => {
      state.CoachArr = action.payload;
    },
    setCurrentCoachNameRedux: (state, action) => {
      state.CurrentCoachName = action.payload;
    },
    setCurrentCoachUrlRedux: (state, action) => {
      state.CurrentCoachUrl = action.payload;
    },
    setCurrentCoachTeamId: (state, action) => {
      state.CurrentCoachTeamID = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setCurrentCoaches,
  setCurrentCoachNameRedux,
  setCurrentCoachUrlRedux,
} = coachSlice.actions;

export default coachSlice.reducer;
