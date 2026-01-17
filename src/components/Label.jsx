import { Check } from "lucide-react";

const Label = ({ title, checked, searchQuery, onClick }) => {
	return (
		<div
			onClick={() => onClick(searchQuery)}
			className="flex gap-2 items-center mb-4"
		>
			<div className="flex  w-5 h-5 items-center justify-center border border-primary rounded cursor-pointer">
				{checked && <Check className="absolute size-5 text-secondary" />}
			</div>
			<p>{title}</p>
		</div>
	);
};

export default Label;
