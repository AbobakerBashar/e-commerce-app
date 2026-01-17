import { Link, useSearchParams } from "react-router-dom";

const FilterTabs = ({ nestedFilters }) => {
	const [searchParams, _] = useSearchParams();
	const type = searchParams.get("type");
	return nestedFilters?.length ? (
		<div className="flex gap-2 p-2 rounded bg-sxlate-200 shadow shdow-slate-400 dark:shadow-slate-600 text-sm ">
			{nestedFilters?.map((filter, index) => (
				<Link
					to={`?type=${filter}`}
					key={filter}
					className={`px-3 py-2 rounded shadow dark:shadow-slate-600 ${
						type === filter || (index == 0 && !type)
							? "bg-secondary text-slate-50"
							: ""
					}`}
				>
					{filter.includes("-") && !filter.includes("watches")
						? filter.split("-")[1].slice(0, 1).toUpperCase() +
						  filter.split("-")[1].slice(1)
						: filter.slice(0, 1).toUpperCase() + filter.slice(1)}
				</Link>
			))}
		</div>
	) : null;
};

export default FilterTabs;
