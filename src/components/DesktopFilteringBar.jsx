import Label from "./Label";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchProducts, setCategory } from "../redux/shopSlice";

const DesktopFilteringBar = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const [searchPramps, setSearchPrams] = useSearchParams();
	const category = searchPramps.get("category");

	const handleFilter = (category) => {
		dispatch(setCategory(category));
		if (category === "all" || !category) {
			setSearchPrams("");
			navigate("/shop");
			dispatch(fetchProducts());
		} else {
			setSearchPrams(`?category=${category}`);
			navigate(`filtredByCategory?category=${category}`);
		}
	};

	return (
		<div className="w-58 pb-7 md:fixed overflow-y-scroll pl-5 pr-4 h-[90vh] hidden md:block shadow dark:shadow-secondary/20">
			<h3 className="text-secondary font-medium text-lg pt-3 mb-2">
				Filter by category
			</h3>
			<Label
				title="All"
				checked={category ? false : true}
				onClick={handleFilter}
				searchQuery="all"
			/>
			<Label
				title="Home & Kitchen"
				checked={
					category === "home-decoration" ||
					category === "kitchen-accessories" ||
					category === "furniture"
				}
				onClick={handleFilter}
				searchQuery="home-decoration"
			/>
			<Label
				title="Electronics"
				checked={
					category === "laptops" ||
					category === "tablets" ||
					category === "smartphones"
				}
				onClick={handleFilter}
				searchQuery="laptops"
			/>
			<Label
				title="Mobile Accessories"
				checked={category === "mobile-accessories"}
				onClick={handleFilter}
				searchQuery="mobile-accessories"
			/>
			<Label
				title="Fashion"
				checked={category === "fashion"}
				onClick={handleFilter}
				searchQuery="fashion&gender=mens&type=mens-shirts"
			/>
			<Label
				title="Beauty"
				checked={category === "beauty"}
				onClick={handleFilter}
				searchQuery="beauty"
			/>
			<Label
				title=" Watches & Jewellery "
				checked={category === "watches" || category === "jewellery"}
				onClick={handleFilter}
				searchQuery="watches"
			/>
			<Label
				title="Fragrances"
				checked={category === "fragrances"}
				onClick={handleFilter}
				searchQuery="fragrances"
			/>
			<Label
				title="Groceries"
				checked={category === "groceries"}
				onClick={handleFilter}
				searchQuery="groceries"
			/>
			<Label
				title="Vehicle"
				checked={category === "vehicle"}
				onClick={handleFilter}
				searchQuery="vehicle"
			/>
			<Label
				title="Sports Accessories"
				checked={category === "sports-accessories"}
				onClick={handleFilter}
				searchQuery="sports-accessories"
			/>
			<Label
				title="Motorcycle"
				checked={category === "motorcycle"}
				onClick={handleFilter}
				searchQuery="motorcycle"
			/>
			<Label
				title="Sunglasses"
				checked={category === "sunglasses"}
				onClick={handleFilter}
				searchQuery="sunglasses"
			/>
			<Label
				title="Tops"
				checked={category === "tops"}
				onClick={handleFilter}
				searchQuery="tops"
			/>
			<Label
				title="Skin Care"
				checked={category === "skin-care"}
				onClick={handleFilter}
				searchQuery="skin-care"
			/>
		</div>
	);
};

export default DesktopFilteringBar;
