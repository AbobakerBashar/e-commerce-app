import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	email: null,
	loading: true,
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setUserEmail(state, action) {
			state.email = action.payload;
			state.loading = false;
		},
		clearUserEmail(state) {
			state.email = null;
			state.loading = false;
		},
	},
});

export const selectUser = (state) => state.auth;
export const { setUserEmail, clearUserEmail } = authSlice.actions;
export default authSlice.reducer;
