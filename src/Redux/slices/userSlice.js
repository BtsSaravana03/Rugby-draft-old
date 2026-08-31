import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    userID: null,
    isAdmin: false,
  },
  reducers: {
    setUserIDAction(state, action) {
      state.userID = action.payload;
    },
    setIsAdminAction(state, action) {
      state.isAdmin = action.payload;
    },
  },
});

export const { setUserIDAction, setIsAdminAction } = userSlice.actions;
export default userSlice.reducer;
