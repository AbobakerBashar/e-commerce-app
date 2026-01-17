import { useEffect } from "react";
import {
	fetchDetails,
	getCurrentIndex,
	getLoading,
	getProductDetails,
	setCurrentIndex,
} from "../redux/detailsSlice";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import { ArrowLeft } from "lucide-react";
import Rating from "../components/Rating";
import { addToCart } from "../redux/cartSlice";
import toast from "react-hot-toast";

const Details = () => {
	const navigate = useNavigate();
	const { id } = useParams();
	const dispatch = useDispatch();
	const details = useSelector(getProductDetails);
	const loading = useSelector(getLoading);
	const currentIndex = useSelector(getCurrentIndex);
	useEffect(() => {
		dispatch(fetchDetails(id));
	}, [id, dispatch]);

	const handleAddToCart = () => {
		dispatch(addToCart(details));
		toast.success("The added succesfully to the cart!");
	};

	if (loading) return <Loader />;
	return (
		<article className="pt-16 md:pt-25 px-8 pb-8 flex flex-col items-center gap-16">
			<div className="flex flex-col md:flex-row gap-8">
				<div className="w-full flex flex-col md:max-h-[60vh] md:w-1/2">
					<div className="h-full flex justify-center w-full">
						<img
							src={details?.images[currentIndex] || details?.images[0]}
							alt={details?.title}
							className="object-center max-h-[60vh] md:h-full"
						/>
					</div>
					<div className="flex w-full -mt-14 justify-center  gap-4">
						{details?.images?.length > 1 &&
							details?.images.map((img, index) => (
								<div key={img}>
									<img
										src={img}
										alt="Product"
										onClick={() => dispatch(setCurrentIndex(index))}
										className={`${
											index === currentIndex
												? "shadow-secondary/70"
												: "dark:shadow-secondary/15"
										} cursor-pointer shadow rounded-xl max-w-25 w-full`}
									/>
								</div>
							))}
					</div>
				</div>
				<div className="w-full justify-center flex flex-col md:w-1/2">
					<h3 className="text-2xl mb-2 font-semibold">{details?.title}</h3>
					<Rating />
					<p className="w-fit px-2 py-1 bg-primary/30 text-2xl font-semibold my-2">
						${details?.price}
					</p>
					<p className="text-slate-500">{details?.description}</p>
					<button
						onClick={handleAddToCart}
						className="bg-primary cursor-pointer hover:scale-105 transition duration-300 px-6 py-2 rounded-md w-fit mt-9 text-slate-50 font-medium"
					>
						Add to Cart
					</button>
				</div>
			</div>
			<button
				onClick={() => navigate(-1)}
				className="flex items-center text-slate-50 p-2 rounded bg-secondary cursor-pointer font-medium hover:bg-secondary/90 duration-300"
			>
				<ArrowLeft className="size-4" />
				Go Back
			</button>
		</article>
	);
};

export default Details;
