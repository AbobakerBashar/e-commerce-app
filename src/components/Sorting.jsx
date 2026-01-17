import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Sorting = () => {
	const [showSoringList, setShowSortingList] = useState(false);
	return (
		<div className="relative">
			<div className="flex items-center gap-2 border border-slate-200 dark:border-secondary/20 px-2.5 rounded py-1.5">
				<h3 className="font-medium">Sort</h3>
				<ChevronDown
					className="cursor-pointer text-secondary"
					onClick={() => setShowSortingList(!showSoringList)}
				/>
			</div>

			<Link relative="path" to="">
				Default
			</Link>

			<li
				onClick={() => setShowSortingList(false)}
				className="border-b border-slate-200 transition duration-300 hover:text-secondary font-medium dark:border-secondary/20 text-center py-3"
			>
				<Link relative="path" to="?sort=price">
					Sort by price
				</Link>
			</li>
			<li
				onClick={() => setShowSortingList(false)}
				className="py-3 transition duration-300 hover:text-secondary font-medium text-center"
			>
				<Link relative="path" to="?sort=ating">
					Sort by rating
				</Link>
			</li>
		</div>
	);
};

export default Sorting;
