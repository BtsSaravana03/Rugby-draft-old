import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  chennaiCoachArr: [
    {
      AutoId: 1,
      BallId: 1,
      CoachName: "MMMMM",
      CoachUrl:
        "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/blue.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 1,
    },
    {
      AutoId: 2,
      BallId: 2,
      CoachName: "CCCCC",
      CoachUrl:
        "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/yellow.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 2,
    },
    {
      AutoId: 3,
      BallId: 3,
      CoachName: "HHHHH",
      CoachUrl:
        "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/cyan.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 3,
    },
    {
      AutoId: 4,
      BallId: 4,
      CoachName: "DDDDD",
      CoachUrl:
        "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/green.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 4,
    },
    {
      AutoId: 5,
      BallId: 5,
      CoachName: "BHBHBH",
      CoachUrl:
        "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/pink.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 5,
    },
    {
      AutoId: 6,
      BallId: 6,
      CoachName: "BEBEBE",
      CoachUrl: "https://dz8zbd8amw7pd.cloudfront.net/LuckyDraw/Images/red.png",
      isActive: true,
      isCurrent: false,
      ID: 1,
      CoachID: 6,
    },
  ],
  chennaiCurrentCoachName: " ",
  chennaiCurrentCoachUrl: " ",
  chennaiCurrentTeamName: " ",
  chennaiCurrentTeamUrl: " ",
};

export const chennaiSlice = createSlice({
  name: "chennai",
  initialState,
  reducers: {
    setchennaiCurrentCoaches: (state, action) => {
      state.chennaiCoachArr = action.payload;
    },
    setchennaiCurrentCoachNameRedux: (state, action) => {
      state.chennaiCurrentCoachName = action.payload;
    },
    setchennaiCurrentCoachUrlRedux: (state, action) => {
      state.chennaiCurrentCoachUrl = action.payload;
    },
    setchennaiCurrentTeamName: (state, action) => {
      state.chennaiCurrentTeamName = action.payload;
    },
    setchennaiCurrentTeamUrl: (state, action) => {
      state.chennaiCurrentTeamUrl = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setchennaiCurrentCoaches,
  setchennaiCurrentCoachNameRedux,
  setchennaiCurrentCoachUrlRedux,
  setchennaiCurrentTeamName,
  setchennaiCurrentTeamUrl,
} = chennaiSlice.actions;

export default chennaiSlice.reducer;
