import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
	loading: false,
	error: "",
	getProductsByCategory: [],
};

export const fetchProductsByCategory = createAsyncThunk(
	"filtredProducts/fetch",
	async (category, { rejectedWithValue }) => {
		try {
			const response = await fetch(
				`https://dummyjson.com/products/category/${category}`
			);
			if (!response.ok) throw new Error("Failed to fetch details");
			const data = await response.json();
			return data.products;
		} catch (err) {
			return rejectedWithValue(err.message);
		}
	}
);

const filtredProductsSlice = createSlice({
	name: "filtredPproducts",
	initialState,
	// reducers: {
	// 	setCategory(state, action) {
	// 		state.category = action.payload;
	// 	},
	// 	viewMore(state) {
	// 		state.limit += 12;
	// 	},
	// },

	extraReducers(builder) {
		builder
			.addCase(fetchProductsByCategory.pending, (state) => {
				state.loading = true;
				state.error = "";
			})
			.addCase(fetchProductsByCategory.fulfilled, (state, action) => {
				state.loading = false;
				state.getProductsByCategory = action.payload;
			})
			.addCase(fetchProductsByCategory.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});
export const selectProductsByCategory = (state) => state.filtredPproducts;
export default filtredProductsSlice.reducer;
