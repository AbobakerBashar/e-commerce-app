import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	isOpen: false,
};

const menuSlice = createSlice({
	initialState,
	name: "menue",
	reducers: {
		openMenu: (state) => {
			state.isOpen = true;
		},
		closeMenu: (state) => {
			state.isOpen = false;
		},
	},
});

export const { openMenu, closeMenu } = menuSlice.actions;
export const getMenuStatus = (state) => state.menu.isOpen;
export default menuSlice.reducer;
