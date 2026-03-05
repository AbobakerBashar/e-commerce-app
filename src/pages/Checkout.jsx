import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { getCartLength } from "../redux/cartSlice";
import PayPalCheckout from "../components/PayPalCheckout";

const Checkout = () => {
	const cartLength = useSelector(getCartLength);

	if (cartLength === 0) return <Navigate to="/cart" replace />;

	return (
		<div className="pt-24 pb-20 min-h-screen">
			<PayPalCheckout />
		</div>
	);
};

export default Checkout;
