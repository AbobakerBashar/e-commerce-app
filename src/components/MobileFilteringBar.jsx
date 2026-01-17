import { Link, useParams } from "react-router-dom";

import { Check } from "lucide-react";
import { useOutsideClick } from "../utils/useOutsideClick";

const MobileFilteringBar = ({
	categories,
	showMobileFilterBar,
	handleCloseMobileFilterBar,
}) => {
	const { category } = useParams();

	const ref = useOutsideClick(handleCloseMobileFilterBar);

	return (
		<div
			ref={ref}
			className={`fixed overflow-y-scroll top-35 bg-slate-50 dark:bg-slate-900 z-10 left-0 px-3 h-[90vh] shadow dark:shadow-secondary/20 transition duration-300 pb-20 ${
				!showMobileFilterBar ? "-translate-x-full" : "translate-x-0"
			}`}
		>
			<h3 className="text-secondary font-medium text-lg pt-3 mb-2">
				Filter by category
			</h3>
			<ul className="flex flex-col gap-3">
				{categories.map((c) => (
					<li key={c.value} className="flex gap-2 items-center">
						<Link
							to={c.value}
							onClick={handleCloseMobileFilterBar}
							className="flex w-5 h-5 items-center justify-center border border-primary rounded cursor-pointer text-secondary"
						>
							{category === c.value ? (
								<Check />
							) : !category && c.label === "All" ? (
								<Check />
							) : null}
						</Link>
						<p>{c.label}</p>
					</li>
				))}
			</ul>
		</div>
	);
};

export default MobileFilteringBar;
