import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import {
	createBrowserRouter,
	createRoutesFromElements,
	Route,
	RouterProvider,
} from "react-router-dom";
import store from "./redux/store";

import ShpoingList from "./components/ShpoingList";
import { AuthProvider } from "./contexts/AuthContext";
import AboutUs from "./pages/AboutUs";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Details from "./pages/Details";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Login, { action as loginAction } from "./pages/auth/Login";
import SignUp, { action as SignupAction } from "./pages/auth/SignUp";
import AppLayout from "./ui/AppLayout";

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<AppLayout />}>
			<Route index element={<Home />} />
			<Route path="shop" element={<Shop />}>
				<Route index element={<ShpoingList />} />
				<Route path=":category" element={<ShpoingList />} />
			</Route>
			<Route path="cart" element={<Cart />} />
			<Route path="checkout" element={<Checkout />} />
			<Route path="contact" element={<Contact />} />
			<Route path="about" element={<AboutUs />} />
			<Route path="details/:id" element={<Details />} />
			<Route path="login" element={<Login />} action={loginAction} />
			<Route path="signup" element={<SignUp />} action={SignupAction} />
		</Route>,
	),
);

const App = () => {
	return (
		<Provider store={store}>
			<AuthProvider>
				<RouterProvider router={router} />
			</AuthProvider>
			<Toaster
				position="top-center"
				containerStyle={{ margin: "8px" }}
				toastOptions={{
					// Default styles for all toasts
					className:
						"text-slate-700 dark:text-slate-50 bg-slate-50 dark:bg-slate-900 px-6 py-4 text-base max-w-[500px] z-[100] rounded-xl shadow-lg border border-slate-200 dark:border-slate-700",

					success: {
						duration: 3000,
						className:
							"text-slate-700 dark:text-slate-50 bg-green-50 dark:bg-green-900 border-green-300 dark:border-green-700",
					},

					error: {
						duration: 5000,
						className:
							"text-slate-700 dark:text-slate-50 bg-red-50 dark:bg-red-900 border-red-300 dark:border-red-700",
					},
				}}
			/>
		</Provider>
	);
};

export default App;
