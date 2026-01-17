import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, getProducts } from "../redux/productsSlice";
import { useEffect } from "react";
import ProductItem from "./ProductItem";
import Loader from "./Loader";
import { Link } from "react-router-dom";

const ProductsList = () => {
	const dispatch = useDispatch();

	const { loading, products } = useSelector(getProducts);
	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	if (loading) return <Loader />;

	return (
		<article className="px-8 md:px-12 py-10 pt-20 flex flex-col items-center gap-12">
			<h2 className="mt-12 text-3xl font-semibold">Top rated products</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
				{products.map(
					(product) =>
						product.rating > 4.8 && (
							<ProductItem key={product.id} product={product} redirectTo="/" />
						)
				)}
			</div>
			<div className="font-medium text-xl">
				View more?
				<Link className="text-primary underline ml-3" to="shop">
					Go to Shoping List
				</Link>
			</div>
		</article>
	);
};

export default ProductsList;
