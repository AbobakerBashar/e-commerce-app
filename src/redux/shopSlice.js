import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
	loading: false,
	category: "all",
	error: "",
	products: [],
	limit: 24,
};

export const fetchProducts = createAsyncThunk(
	"shop/fetch",
	async (_, { rejectedWithValue }) => {
		try {
			const response = await fetch(
				"https://dummyjson.com/products/?limit=10000"
			);

			if (!response.ok) throw new Error("Failed to fetch details");
			const data = await response.json();
			return data.products;
		} catch (err) {
			return rejectedWithValue(err.message);
		}
	}
);

const shopSlice = createSlice({
	name: "shop",
	initialState,
	reducers: {
		setCategory(state, action) {
			state.category = action.payload;
		},
		viewMore(state) {
			state.limit += 12;
		},
	},

	extraReducers(builder) {
		builder
			.addCase(fetchProducts.pending, (state) => {
				state.loading = true;
				state.error = "";
			})
			.addCase(fetchProducts.fulfilled, (state, action) => {
				state.loading = false;
				state.products = action.payload;
			})
			.addCase(fetchProducts.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});
// fetch("https://dummyjson.com/products/categories")
// 	.then((res) => res.json())
// 	.then((data) => console.log(data));
export const selectShop = (state) => state.shop;
export const { setCategory, viewMore } = shopSlice.actions;
export default shopSlice.reducer;
