import React from "react";
import { Link } from "react-router-dom";

const Logo = () => {
	return (
		<Link to="/" className="text-3xl text-primary font-semibold">
			<span className="text-secondary">e</span>Shop
		</Link>
	);
};

export default Logo;
