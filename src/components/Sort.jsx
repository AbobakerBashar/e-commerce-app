import { useSearchParams } from "react-router-dom";

const Sort = ({ options }) => {
	const [searchParams, setSearchParamas] = useSearchParams();

	const sortBy = searchParams.get("sortBy");

	const handleChange = (e) => {
		searchParams.set("sortBy", e.target.value);
		setSearchParamas(searchParams);
	};

	return (
		<select
			value={sortBy || ""}
			onChange={handleChange}
			className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 p-2 rounded outline-0 w-60"
		>
			{options.map((option) => (
				<option
					key={option.value}
					value={option.value}
					className={`hover:bg-slate-200 ${
						sortBy === option.value
							? "bg-slate-300 dark:bg-slate-500"
							: "bg-slate-50 dark:bg-slate-900"
					}`}
				>
					{option.label}
				</option>
			))}
		</select>
	);
};

export default Sort;
