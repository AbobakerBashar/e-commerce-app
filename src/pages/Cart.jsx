import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { selectUser } from "../redux/authSlice";
import { clearCart, getCart, getCartLength } from "../redux/cartSlice";
import { formatCurency } from "../utils/formatCurency";

import { Trash2 } from "lucide-react";
import CartItem from "../components/CartItem";
import Loader from "../components/Loader";

// export const loader = async ({ request }) => {
// 	const url = new URL(request.url);
// 	const pathName = url.pathname;

// 	requiredAuth({ message: "You must to login first", redirectTo: pathName });
// 	return null;
// };
// const auth = store.getState().auth;

const Cart = () => {
	const { email, loading } = useSelector(selectUser);
	const dispatch = useDispatch();
	const cart = useSelector(getCart);
	const cartLength = useSelector(getCartLength);
	const totalPrice = cart.reduce(
		(acu, item) => acu + item.quantity * item.price,
		0,
	);

	const handleClearCart = () => {
		dispatch(clearCart());
	};

	if (loading) return <Loader />;

	// if (!email) return <Navigate to={"/login?redirectTo=/cart"} replace />;
	if (cartLength === 0)
		return (
			<h2 className="pt-25 text-center text-2xl font-medium">
				Your Cart is Empty!
			</h2>
		);

	return (
		<div className="pt-20 flex flex-col pb-20">
			<h3 className="text-2xl font-semibold mt-5 self-center">Your Cart</h3>
			<button
				onClick={handleClearCart}
				className="self-end flex  px-5 mb-5 py-3 rounded transition duration-300 cursor-pointer shadow dark:shadow-secondary/20 mr-5 md:mr-10 text-red-600"
			>
				<Trash2 size={22} />
				<p className="font-medium">Clear Cart</p>
			</button>
			{cart.map((item) => (
				<CartItem key={item.id} cart={item} />
			))}
			<div className="fixed flex flex-col bottom-2 p-3 bg-slate-50 dark:bg-slate-900 shadow dark:shadow-secondary/20 font-medium right-5 text-lg">
				<p className=" text-nowrap">
					Total price = {formatCurency(totalPrice)}
				</p>
				<span className="w-full h-[2px] mb-[1.5px] bg-primary"></span>
				<span className="w-full h-[2px] bg-primary"></span>
			</div>
		</div>
	);
};

export default Cart;
