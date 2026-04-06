import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  loggedIn: false,
  isMobile: false,
  isHamburgerMenuOpen: false,
};
const interfaceSlice = createSlice({
  name: "interfaceSlice",
  initialState,
  reducers: {
    isUserLoggedIn: (state, action) => {
      state.loggedIn = action.payload;
    },
    toggleMobileMode: (state, action) => {
      state.isMobile = action.payload;
    },
    toggleHamburgerMenu: (state, action) => {
      if (state.isMobile) state.isHamburgerMenuOpen = action.payload;
    },
  },
});

export const { isUserLoggedIn, toggleMobileMode, toggleHamburgerMenu } =
  interfaceSlice.actions;

//SELECTORS
export const isLoggedInState = (state) => state.interfaceSlice.loggedIn;
export const isMobileState = (state) => state.interfaceSlice.isMobile;
export const isHamburgerMenuOpenState = (state) =>
  state.interfaceSlice.isHamburgerMenuOpen;

export default interfaceSlice.reducer;
