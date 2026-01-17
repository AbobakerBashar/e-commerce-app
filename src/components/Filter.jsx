import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchProducts, selectShop } from "../redux/shopSlice";
import { useDispatch, useSelector } from "react-redux";
import Loader from "./Loader";
import { fetchProductsByCategory } from "../redux/filtredPproductsSlice";

const TypesBar = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const [serchPrams] = useSearchParams();
	const category = serchPrams.get("category");
	const type = serchPrams.get("type");
	const gender = serchPrams.get("gender");
	const { loading } = useSelector(selectShop);
	const searchPramsString = ({ key, value, remove }, { key2, value2 }) => {
		const search = new URLSearchParams(serchPrams);
		if (key2) {
			search.set(key, value);
			search.set(key2, value2);
		} else {
			search.set(key, value);
		}
		if (remove) search.delete(remove);
		return `?${search.toString()}`;
	};

	useEffect(() => {
		console.log(category);
		switch (category) {
			case !category || "all":
				dispatch(fetchProducts());
				break;
			case "home_and_kitchen":
				if (!type) dispatch(fetchProductsByCategory("furniture"));
				else dispatch(fetchProductsByCategory(type));
				break;
			case "electronics":
				if (!type) dispatch(fetchProductsByCategory("laptops"));
				else dispatch(fetchProductsByCategory({ category: type }));
				break;
			case "fashion":
				if (!type) dispatch(fetchProductsByCategory("mens-shirts"));
				else dispatch(fetchProductsByCategory(type));
				break;
			case "watches":
				if (!gender || gender === "mens")
					dispatch(fetchProductsByCategory("mens-watches"));
				else dispatch(fetchProductsByCategory({ category: "womens-watches" }));
				break;
			case "jewellery":
				dispatch(fetchProductsByCategory("womens-jewellery"));
				break;
			default:
				dispatch(fetchProductsByCategory(category));
		}
	}, [dispatch, category, type, gender]);

	if (loading) return <Loader />;

	if (
		category === "kitchen-accessories" ||
		category === "home-decoration" ||
		category === "furniture"
	)
		return (
			<div className="flex justify-center flex-wrap w-full gap-5">
				<button
					onClick={() =>
						navigate(
							searchPramsString(
								{ key: "category", value: "home-decoration" },
								{}
							)
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "home-decoration" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Home Decoration
				</button>
				<button
					onClick={() =>
						navigate(
							searchPramsString(
								{
									key: "category",
									value: "kitchen-accessories",
								},
								{}
							)
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "kitchen-accessories" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Kitchen Accessories
				</button>
				<button
					onClick={() =>
						navigate(
							searchPramsString({ key: "category", value: "furniture" }, {})
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "furniture" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Furniture
				</button>
			</div>
		);

	if (
		category === "laptops" ||
		category === "tablets" ||
		category === "smartphones"
	)
		return (
			<div className="flex justify-center flex-wrap w-full gap-5">
				<button
					onClick={() =>
						navigate(
							searchPramsString({ key: "category", value: "laptops" }, {})
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "laptops" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Laptops
				</button>
				<button
					onClick={() =>
						navigate(
							searchPramsString({ key: "category", value: "tablets" }, {})
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "tablets" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Tablets
				</button>
				<button
					onClick={() =>
						navigate(
							searchPramsString({ key: "category", value: "smartphones" }, {})
						)
					}
					className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
						category === "smartphones" ? "bg-secondary" : "bg-slate-400"
					}`}
				>
					Smartphones
				</button>
			</div>
		);

	if (category === "fashion")
		return (
			<div>
				<div className="flex flex-wrap justify-center w-full gap-5">
					<button
						onClick={() =>
							navigate(
								searchPramsString(
									{ key: "gender", value: "mens" },
									{ key2: "type", value2: "mens-shirts" }
								)
							)
						}
						className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
							gender === "mens" ? "bg-secondary" : "bg-slate-400"
						}`}
					>
						Mens
					</button>
					<button
						onClick={() =>
							navigate(
								searchPramsString(
									{ key: "gender", value: "womens" },
									{ key2: "type", value2: "womens-bags" }
								)
							)
						}
						className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
							gender === "womens" ? "bg-secondary" : "bg-slate-400"
						}`}
					>
						Womens
					</button>
				</div>
				<div className="flex justify-center gap-5 mt-5">
					{gender === "mens" ? (
						<>
							<button
								onClick={() => {
									navigate(
										searchPramsString({ key: "type", value: "mens-shirts" }, {})
									);
								}}
								className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
									type === "mens-shirts" ? "text-secondary" : "text-slate-500"
								}`}
							>
								Shirts
							</button>
							<button
								onClick={() => {
									navigate(
										searchPramsString({ key: "type", value: "mens-shoes" }, {})
									);
								}}
								className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
									type === "mens-shoes" ? "text-secondary" : "text-slate-500"
								}`}
							>
								Shoes
							</button>
						</>
					) : (
						<>
							<button
								onClick={() => {
									navigate(
										searchPramsString({ key: "type", value: "womens-bags" }, {})
									);
								}}
								className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
									type === "womens-bags" ? "text-secondary" : "text-slate-500"
								}`}
							>
								Bags
							</button>
							<button
								onClick={() => {
									navigate(
										searchPramsString(
											{ key: "type", value: "womens-dresses" },
											{}
										)
									);
								}}
								className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
									type === "womens-dresses"
										? "text-secondary"
										: "text-slate-500"
								}`}
							>
								Dresses
							</button>
							<button
								onClick={() => {
									navigate(
										searchPramsString(
											{ key: "type", value: "womens-shoes" },
											{}
										)
									);
								}}
								className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
									type === "womens-shoes" ? "text-secondary" : "text-slate-500"
								}`}
							>
								Shoes
							</button>
						</>
					)}
				</div>
			</div>
		);

	if (category === "watches" || category === "jewellery")
		return (
			<div>
				<div className="flex flex-wrap justify-center w-full gap-5">
					<button
						onClick={() =>
							navigate(
								searchPramsString({ key: "category", value: "watches" }, {})
							)
						}
						className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
							category === "watches" ? "bg-secondary" : "bg-slate-400"
						}`}
					>
						Watches
					</button>
					<button
						onClick={() =>
							navigate(
								searchPramsString(
									{
										key: "category",
										value: "jewellery",
										delete: "gender",
									},
									{}
								)
							)
						}
						className={`px-5 py-2 rounded-md text-slate-50 font-medium cursor-pointer transition duration-300 hover:bg-secondary ${
							category === "jewellery" ? "bg-secondary" : "bg-slate-400"
						}`}
					>
						Jewellery
					</button>
				</div>
				{category === "watches" && (
					<div className="flex justify-center gap-5 mt-5">
						<button
							onClick={() => {
								navigate(
									searchPramsString({ key: "gender", value: "mens" }, {})
								);
							}}
							className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
								gender === "mens" || gender === null
									? "text-secondary"
									: "text-slate-500"
							}`}
						>
							Mens
						</button>
						<button
							onClick={() => {
								navigate(
									searchPramsString({ key: "gender", value: "womens" }, {})
								);
							}}
							className={`font-medium hover:underline transition duration-300 hover:text-secondary cursor-pointer ${
								gender === "womens" ? "text-secondary" : "text-slate-500"
							}`}
						>
							Womens
						</button>
					</div>
				)}
			</div>
		);
};

export default TypesBar;
