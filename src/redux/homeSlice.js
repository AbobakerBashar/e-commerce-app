import { Link } from "react-router-dom";
import image1 from "/images/landing-1.jpg";
import image2 from "/images/landing-2.jpg";
import image3 from "/images/landing-3.jpg";
import image4 from "/images/landing-4.jpg";
import image5 from "/images/landing-5.jpg";
import image6 from "/images/landing-6.jpg";
import image7 from "/images/landing-7.jpg";
import image8 from "/images/landing-8.jpg";
import { createSlice } from "@reduxjs/toolkit";
const initialState = {
	sliders: [image1, image2, image3, image4, image5, image6, image7, image8],
	currentIndex: 0,
};

const homeSlice = createSlice({
	initialState,
	name: "home",
	reducers: {
		previousSlider(state) {
			state.currentIndex =
				state.currentIndex > 0
					? (state.currentIndex -= 1)
					: (state.currentIndex = state.sliders.length - 1);
		},
		nextSlider(state) {
			state.currentIndex =
				state.currentIndex < state.sliders.length
					? (state.currentIndex += 1)
					: (state.currentIndex = 0);
		},
	},
});

export const { previousSlider, nextSlider } = homeSlice.actions;
export const getCurrentIndex = (state) => state.home.currentIndex;
export const getSliders = (state) => state.home.sliders;
export default homeSlice.reducer;
