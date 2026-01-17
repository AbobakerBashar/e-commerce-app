import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => {
	const savedTheme = localStorage.getItem("theme");
	if (savedTheme) {
		return savedTheme;
	}
	return window.matchMedia("(prefers-color-scheme: dark)").matches
		? "dark"
		: "light";
};

const themeSlice = createSlice({
	name: "theme",
	initialState: {
		mode: getInitialTheme() === "dark",
	},
	reducers: {
		darkMode: (state) => {
			state.mode = state.mode = "dark";
			localStorage.setItem("theme", state.mode);
			document.documentElement.setAttribute("data-theme", "dark");
		},
		lightMode: (state) => {
			state.mode = state.mode = "light";
			localStorage.setItem("theme", state.mode);
			document.documentElement.setAttribute("data-theme", "light");
		},
		setTheme: (state, action) => {
			state.mode = action.payload;
			localStorage.setItem("theme", state.mode);
			document.documentElement.setAttribute("data-theme", state.mode);
		},
	},
});

export const { lightMode, darkMode, setTheme } = themeSlice.actions;
export const geteMode = (state) => state.theme.mode;
export default themeSlice.reducer;
