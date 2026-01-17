import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Rating from "./Rating";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import toast from "react-hot-toast";
import { selectUser } from "../redux/authSlice";
import Loader from "./Loader";
const ProductItem = ({ product, redirectTo }) => {
	const navigate = useNavigate();

	const dispatch = useDispatch();
	const { email } = useSelector(selectUser);
	const handeAddToCart = () => {
		if (!email)
			return navigate(
				`/login?message=You must to login first&redirectTo=${redirectTo}`
			);
		dispatch(addToCart(product));
		toast.success("The product added succesfully to the cart!");
	};

	return (
		<div className="shadow w-full px-5 pb-3 rounded-md relative flex flex-col dark:shadow-slate-50/20 transition duration-300 transform hover:-translate-y-1.5 hover:scale-105">
			<img
				onClick={() => navigate(`/details/${product.id}`)}
				src={product.images[0]}
				alt={product.title}
				className="max-h-43 self-center mb-2 cursor-pointer"
			/>
			<h3 className="line-clamp-1 text-xl mb-2 font-semibold">
				{product.title}
			</h3>
			<Rating rating={product.rating} />
			<div className="flex font-meduim justify-between gap-2 items-center">
				<p className="text-primary text-xl mt-2 px-3 py-1 bg-slate-200 dark:bg-slate-600 rounded-full font-medium">
					${product.price}
				</p>
				<div
					onClick={handeAddToCart}
					className="relative cursor-pointer p-2.5 bg-slate-200 dark:bg-slate-600 rounded-full"
				>
					<ShoppingCart className="size-7 text-primary" />
				</div>
			</div>
		</div>
	);
};

export default ProductItem;
