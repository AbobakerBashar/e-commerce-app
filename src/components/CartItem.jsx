import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
	dencreaseQuantity,
	increaseQuantity,
	removeFromCart,
} from "../redux/cartSlice";
import { formatCurency } from "../utils/formatCurency";

const CartItem = ({ cart }) => {
	const dispatch = useDispatch();

	const handleRemoveFromCart = () => {
		dispatch(removeFromCart(cart.id));
	};

	const totalProduct = cart.price * cart.quantity;

	return (
		<div className="shadow dark:shadow-secondary/15 h-40 flex items-center justify-between px-5 md:px-16">
			<img src={cart?.images[0]} alt={cart.title} className="h-full" />
			<p className="text-lg font-medium">{cart.brand || cart.title}</p>
			<div className="flex gap-4 shadow dark:shadow-slate-100/20 h-12 px-5 items-center rounded-full">
				{cart.quantity > 1 ? (
					<Minus
						onClick={() => dispatch(dencreaseQuantity(cart.id))}
						className="size-6 text-red-700 cursor-pointer"
					/>
				) : (
					<Trash2
						onClick={handleRemoveFromCart}
						className="size-6 cursor-pointer text-red-700"
					/>
				)}

				<span className="text-xl font-medium text-primary">
					{cart.quantity}
				</span>
				<Plus
					onClick={() => dispatch(increaseQuantity(cart.id))}
					className="size-6 text-secondary cursor-pointer"
				/>
			</div>
			<div className="text-primary font-medium overflow-hidden text-nowrap">
				{cart.price} x {cart.quantity} = {formatCurency(totalProduct)}
			</div>
		</div>
	);
};

export default CartItem;
