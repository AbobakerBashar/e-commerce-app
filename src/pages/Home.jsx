import { Link } from "react-router-dom";
import { getCurrentIndex, getSliders } from "../redux/homeSlice";
import { useSelector } from "react-redux";
import { ChevronRightIcon, ChevronLeftIcon } from "lucide-react";
import ProductsList from "../components/ProductsList";
import Footer from "../components/Footer";

const Home = () => {
	const currentIndex = useSelector(getCurrentIndex);
	const sliders = useSelector(getSliders);
	const currentSlider = sliders[currentIndex];
	// const dispatch = useDispatch();
	// useEffect(() => {
	// 	const interval = setInterval(() => {
	// 		dispatch(previousSlider());
	// 	}, 5000);
	// 	return () => clearInterval(interval);
	// }, [dispatch]);

	// const handleNextSlider = () => {
	// 	dispatch(previousSlider());
	// };
	// const handlePrevSlider = () => {
	// 	dispatch(nextSlider());
	// };

	return (
		<>
			<section className="pt-0 h-[calc(100vh-80px)] relative">
				<img
					src={currentSlider}
					alt="Slider"
					className="absolute w-full top-20 object-cover h-full"
				/>
				<div className="absolute w-full flex items-center justify-center top-20 h-full bg-slate-900/40 flex-col text-slate-50 px-8">
					<h2 className="text-3xl lg:text-5xl font-bold">Shop Smarter</h2>
					<p className="text-xl mt-3">
						Discover the best products at unbeatable prices, all in one place.
					</p>
					<Link
						to="shop"
						className="text-slate-50 bg-primary py-3 px-5 hover:scale-105 transition duration-300 mt-6 rounded font-medium"
					>
						Shop Now
					</Link>
				</div>
				{/* <div
					onClick={handlePrevSlider}
					className="w-10  left-3 transform translate-y-1/2 h-10 rounded-full bg-slate-50 flex items-center absolute top-1/2 justify-center cursor-pointer transition duration-300 hover:scale-105"
				>
					<ChevronLeftIcon className="size-8 text-slate-900" />
				</div> */}
				{/* <div
					onClick={handleNextSlider}
					className="w-10 right-3 transform translate-y-1/2 h-10 rounded-full bg-slate-50 flex items-center absolute top-1/2 justify-center cursor-pointer transition duration-300 hover:scale-105"
				>
					<ChevronRightIcon className="size-8 text-slate-900" />
				</div> */}
			</section>
			<ProductsList />
			<Footer />
		</>
	);
};

export default Home;
