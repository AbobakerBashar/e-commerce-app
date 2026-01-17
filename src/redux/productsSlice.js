import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
	"products/fetch",
	async (_, { rejectWithValue }) => {
		try {
			const response = await fetch(
				"https://dummyjson.com/products/?limit=1000"
			);
			if (!response.ok) {
				throw new Error("Failed to fetch products");
			}
			const data = await response.json();
			return data.products;
		} catch (err) {
			return rejectWithValue(err.message);
		}
	}
);

const initialState = {
	loading: false,
	error: "",
	limit: 24,
	products: [],
};

const productsSlice = createSlice({
	initialState,
	name: "products",
	reducers: {
		seeMore(state) {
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

export const { seeMore } = productsSlice.actions;
export const getProducts = (state) => state.products;
export default productsSlice.reducer;
