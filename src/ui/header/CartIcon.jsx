import { ShoppingCart } from "lucide-react";
import { NavLink } from "react-router-dom";
import { getCart } from "../../redux/cartSlice";
import { selectUser } from "../../redux/authSlice";
import { useSelector } from "react-redux";

import Loader from "../../components/Loader";

const CartIcon = ({ mobile, handleCloseMenu }) => {
	const cartQuantity = useSelector(getCart).length;

	const { email, loading } = useSelector(selectUser);

	if (loading) return <Loader />;

	return (
		<NavLink
			to="cart"
			onClick={() => handleCloseMenu?.()}
			className={({ isActive }) =>
				`relative flex items-center justify-center hover:bg-slate-200 transition duration-300 dark:hover:bg-slate-600 ${
					isActive ? "bg-slate-200 dark:bg-slate-600" : ""
				} ${mobile ? "w-full gap-3 py-3.5 rounded" : "h-12 w-12 rounded-full"}`
			}
		>
			{mobile && <span className="font-semibold">Cart</span>}
			<ShoppingCart className="text-primary size-8" />
			{email && cartQuantity > 0 && (
				<span
					className={`absolute -top-1 px-1.5 text-slate-50 rounded-full bg-red-600 text-sm right-2 ${
						mobile ? "right-11 top-0" : ""
					}`}
				>
					{cartQuantity}
				</span>
			)}
		</NavLink>
	);
};

export default CartIcon;
