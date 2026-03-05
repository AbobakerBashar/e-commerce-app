import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

import { selectUser } from "../redux/authSlice";
import { clearCart, getCart, getCartLength } from "../redux/cartSlice";
import { formatCurency } from "../utils/formatCurency";

import { ShoppingBag, Trash2 } from "lucide-react";
import CartItem from "../components/CartItem";
import Loader from "../components/Loader";

const Cart = () => {
	const { email, loading } = useSelector(selectUser);
	const dispatch = useDispatch();
	const navigate = useNavigate();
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

	if (!email) return <Navigate to={"/login?redirectTo=/cart"} replace />;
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

			{/* Total & Checkout */}
			<div className="flex flex-col items-center gap-4 mt-8 px-5">
				<div className="text-xl font-bold text-slate-800 dark:text-slate-100">
					Total: {formatCurency(totalPrice)}
				</div>
				<button
					onClick={() => navigate("/checkout")}
					className="flex items-center gap-2 bg-primary hover:bg-orange-600 text-white font-semibold text-lg px-10 py-3 rounded-full shadow-lg transition duration-300 cursor-pointer"
				>
					<ShoppingBag size={20} />
					Checkout
				</button>
			</div>
		</div>
	);
};

export default Cart;
