import { SlidersHorizontal, X } from "lucide-react";

import DesktopFilteringBar from "../components/DesktopFilteringBar";
import MobileFilteringBar from "../components/MobileFilteringBar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import SideBar from "../components/SideBar";

const categories = [
	{ label: "All", value: "/shop" },
	{ label: "Home decoration", value: "home-decoration" },
	{ label: "Kitchen accessories", value: "kitchen-accessories" },
	{ label: "Furniture", value: "furniture" },
	{ label: "Electronics", value: "laptops_tablets_smartphones" },
	{ label: "Mobile Accessories", value: "mobile-accessories" },
	{ label: "Men's Fashion", value: "mens-shirts_mens-shoes" },
	{
		label: "Women's Fashion",
		value: "womens-dresses_womens-bags_womens-shoes",
	},
	{ label: "Tops", value: "tops" },
	{ label: "Sunglasses ", value: "sunglasses" },
	{ label: "Fragrances ", value: "fragrances" },
	{ label: "Groceries ", value: "groceries" },
	{ label: "Vehicle ", value: "vehicle" },
	{ label: "Motorcycle ", value: "motorcycle" },
	{ label: "Sports Accessories ", value: "sports-accessories" },
	{ label: "Skin Care", value: "skin-care" },
	{ label: "Beauty & Jewellery", value: "beauty_womens-jewellery" },
	{ label: "Watches ", value: "watches" },
];

function Shop() {
	const [showMobileFilterBar, setShowMobileFilterBar] = useState(false);

	const handleCloseMobileFilterBar = () => {
		setShowMobileFilterBar(false);
	};
	return (
		<section className="pt-20 pb-15 px-8 md:pl-0 md:pr-4 flex flex-col items-center  md:items-start">
			{/* <DesktopFilteringBar /> */}
			<SideBar categories={categories} />
			<button className="md:hidden w-11 rounded-full fixed left-2 top-22 h-11 flex items-center justify-center bg-slate-300 cursor-pointer dark:bg-slate-600">
				{!showMobileFilterBar ? (
					<SlidersHorizontal onClick={() => setShowMobileFilterBar(true)} />
				) : (
					<X onClick={() => setShowMobileFilterBar(false)} />
				)}
			</button>
			<MobileFilteringBar
				categories={categories}
				showMobileFilterBar={showMobileFilterBar}
				handleCloseMobileFilterBar={handleCloseMobileFilterBar}
			/>
			<div className="flex items-center w-full">
				<Outlet />
			</div>
		</section>
	);
}

export default Shop;
