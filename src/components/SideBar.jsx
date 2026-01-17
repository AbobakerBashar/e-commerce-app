import { Check } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const SideBar = ({ categories }) => {
	const { category } = useParams();

	return (
		<aside className="w-58 pb-7 md:fixed overflow-y-scroll pl-5 pr-4 h-[90vh] hidden md:block shadow dark:shadow-secondary/20">
			<h3 className="font-medium text-lg pt-3 mb-2">Filter by category</h3>
			<ul className="flex flex-col gap-3">
				{categories.map((c) => (
					<li key={c.value} className="flex gap-2 items-center">
						<Link
							to={c.value}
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
		</aside>
	);
};

export default SideBar;
