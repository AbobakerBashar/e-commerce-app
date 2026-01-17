import { configureStore } from "@reduxjs/toolkit";
import headerReducer from "./headerSlice";
import themeReducer from "./header/themeSlice";
import menuReducer from "./header/menuSlice";
import homeReducer from "./homeSlice";
import productsReducer from "./productsSlice";
import detailsReducer from "./detailsSlice";
import cartReducer from "./cartSlice";
import shopReducer from "./shopSlice";
import filtredPproductsReducer from "./filtredPproductsSlice";
import authReducer from "./authSlice";

const store = configureStore({
	reducer: {
		header: headerReducer,
		theme: themeReducer,
		menu: menuReducer,
		home: homeReducer,
		products: productsReducer,
		details: detailsReducer,
		cart: cartReducer,
		shop: shopReducer,
		filtredPproducts: filtredPproductsReducer,
		auth: authReducer,
	},
});

export default store;
