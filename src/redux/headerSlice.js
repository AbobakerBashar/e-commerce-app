import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	isModeDark: false,
};

const headerSlice = createSlice({
	name: "header",
	initialState,
	reducers: {
		toggleMode(state, action) {
			state.isModeDark = action.payload;
		},
	},
});

export const { toggleMode } = headerSlice.actions;

export default headerSlice.reducer;
