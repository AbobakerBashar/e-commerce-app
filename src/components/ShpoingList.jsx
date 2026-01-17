import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useSearchParams } from "react-router-dom";
import { fetchProducts, selectShop, viewMore } from "../redux/shopSlice";
import Loader from "./Loader";
import ProductItem from "./ProductItem";
import Sort from "./Sort";
import FilterTabs from "./FilterTabs";

const options = [
	{ value: "price-asc", label: "Sort by price (low first)" },
	{ value: "price-desc", label: "Sort by price (high first)" },
	{ value: "rating-asc", label: "Sort by rating (low first)" },
	{ value: "rating-desc", label: "Sort by rating (high first)" },
];

const ShpoingList = () => {
	const { products, loading, limit } = useSelector(selectShop);
	console.log(products);
	const dispatch = useDispatch();
	const [searchPrams, _] = useSearchParams();

	const { category } = useParams();
	const type = searchPrams.get("type");
	const sortBy = searchPrams.get("sortBy");

	const filtredProducts = category
		? [...products].filter((product) =>
				category.includes("_")
					? type
						? product.category === type
						: product.category === category.split("_")[0]
					: category.includes("watches")
					? product.category === "mens-watches" ||
					  product.category === "womens-watches"
					: product.category === category
		  )
		: products;

	const nestedFilters =
		category && category.includes("_") ? category.split("_") : null;

	const [field, direction] = sortBy ? sortBy.split("-") : ["", ""];
	const modifier = direction === "asc" ? 1 : -1;
	const sortedProducts = [...filtredProducts]?.sort(
		(a, b) => (a[field] - b[field]) * modifier
	);

	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	const handleSeeMore = () => dispatch(viewMore());

	if (loading) return <Loader />;
	return (
		<div className="flex flex-col md:ml-60 mt-3 items-center flex-1">
			<div className="mb-4 flex flex-col md:flex-row flex-wrap items-center gap-6">
				<FilterTabs nestedFilters={nestedFilters} />
				<Sort options={options} />
			</div>
			<div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
				{sortedProducts.map(
					(product, index) =>
						index < limit && (
							<ProductItem
								key={product.id}
								product={product}
								redirectTo="/shop"
							/>
						)
				)}
			</div>
			{!category && (
				<button
					onClick={handleSeeMore}
					className="font-medium text-lg bg-primary text-slate-50 rounded-md py-2 mt-9 transition duration-300 hover:scale-105 cursor-pointer px-5"
				>
					View More
				</button>
			)}
		</div>
	);
};

export default ShpoingList;
