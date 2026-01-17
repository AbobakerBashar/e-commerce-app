import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
	loading: false,
	error: "",
	currentIndex: 0,
	length: 0,
	productDetails: null,
};

export const fetchDetails = createAsyncThunk(
	"details/fetch",
	async (id, { rejectedWithValue }) => {
		try {
			const response = await fetch(`https://dummyjson.com/products/${id}`);
			if (!response.ok) throw new Error("Failed to fetch details");
			const data = await response.json();
			return data;
		} catch (err) {
			return rejectedWithValue(err.message);
		}
	}
);

const detailsSlice = createSlice({
	name: "details",
	initialState,
	reducers: {
		setCurrentIndex(state, action) {
			state.currentIndex = action.payload;
		},
	},
	extraReducers(builder) {
		builder
			.addCase(fetchDetails.pending, (state) => {
				state.loading = true;
				state.error = "";
			})
			.addCase(fetchDetails.fulfilled, (state, action) => {
				state.error = "";
				state.productDetails = action.payload;
				state.loading = false;
				state.length = action.payload.images.length;
			})
			.addCase(fetchDetails.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const { setCurrentIndex } = detailsSlice.actions;
export const getProductDetails = (state) => state.details.productDetails;
export const getLoading = (state) => state.details.loading;
export const getCurrentIndex = (state) => state.details.currentIndex;
// export const getProductDetails = (state) => state.details;
export default detailsSlice.reducer;
