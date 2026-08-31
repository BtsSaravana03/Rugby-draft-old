import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  TeamsArr: [],
  TopBallPositions: {
    1: { top: 10, left: 39 },
    2: { top: 20, left: 130 },
    3: { top: 24, left: 216 },
    4: { top: 120, left: 210 }, 
    5: { top: 117, left: 121 },
    6: { top: 120, left: 40 },
  },
  CurrentTeamName: " ",
  CurrentTeamUrl: "",
  start: true,
  one: true,
  two: true,
  three: true,
  four: true,
  five: true,
  six: true,
};

export const teamsSlice = createSlice({
  name: "teamsArr",
  initialState,
  reducers: {
    setCurrentTeam: (state, action) => {
      state.TeamsArr = action.payload;
    },
    setCurrentTeamName: (state, action) => {
      state.CurrentTeamName = action.payload;
    },
    setCurrentTeamUrlredux: (state, action) => {
      state.CurrentTeamUrl = action.payload;
    },
    setStart: (state, action) => {
      state.start = action.payload;
    },
    setOne: (state, action) => {
      state.one = action.payload;
    },
    setTwo: (state, action) => {
      state.two = action.payload;
    },
    setThree: (state, action) => {
      state.three = action.payload;
    },
    setFour: (state, action) => {
      state.four = action.payload;
    },
    setFive: (state, action) => {
      state.five = action.payload;
    },
    setSix: (state, action) => {
      state.six = action.payload;
    },
    setTopBallPositions: (state, action) => {
      state.TopBallPositions = action.payload;
    },
    updateBallPosition: (state, action) => {
      const { id, newPosition } = action.payload;
      state.TopBallPositions[id] = newPosition;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setCurrentTeam,
  setCurrentTeamName,
  setCurrentTeamUrlredux,
  setTopBallPositions,
  updateBallPosition,
  setStart,
  setOne,
  setTwo,
  setThree,
  setFour,
  setFive,
  setSix,
} = teamsSlice.actions;

export default teamsSlice.reducer;
