import { Star } from "lucide-react";
import React from "react";

const Rating = ({ rating }) => {
	return (
		<div className="flex">
			{Array.from({ length: 5 }).map((_, index) => (
				<Star
					key={index}
					className={`size-6 ${
						index + 1 > rating
							? "dark:text-slate-100 text-slate-500"
							: "text-yellow-500"
					}`}
				/>
			))}
		</div>
	);
};

export default Rating;
