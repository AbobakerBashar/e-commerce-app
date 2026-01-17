import { createSlice } from "@reduxjs/toolkit";

const initialState = () => {
	const savedCart = localStorage.getItem("cart");
	return savedCart ? JSON.parse(savedCart) : [];
};
const saveCart = (cart) => localStorage.setItem("cart", JSON.stringify(cart));
// localStorage.clear("cart");
const cartSlice = createSlice({
	name: "cart",
	initialState: { cart: initialState() },
	reducers: {
		addToCart(state, action) {
			const newItem = { ...action.payload, quantity: 1 };
			const existing = state.cart.find((item) => item.id === newItem.id);
			if (existing) {
				existing.quantity += 1;
			} else {
				state.cart.push(newItem);
			}
			saveCart(state.cart);
		},
		increaseQuantity(state, action) {
			const targetItem = state.cart.find((item) => item.id === action.payload);
			targetItem.quantity += 1;
			saveCart(state.cart);
		},
		dencreaseQuantity(state, action) {
			const targetItem = state.cart.find((item) => item.id === action.payload);
			targetItem.quantity -= 1;
			saveCart(state.cart);
		},
		removeFromCart(state, action) {
			state.cart = state.cart.filter((item) => item.id !== action.payload);
			saveCart(state.cart);
		},
		clearCart(state) {
			state.cart = [];
			saveCart([]);
		},
	},
});

export const {
	addToCart,
	removeFromCart,
	clearCart,
	increaseQuantity,
	dencreaseQuantity,
} = cartSlice.actions;
export const getCart = (state) => state.cart.cart;
export const getCartLength = (state) => state.cart.cart.length;
export default cartSlice.reducer;
