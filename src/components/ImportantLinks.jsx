import { Link } from "react-router-dom";

const ImportantLinks = () => {
	return (
		<ul className="flex flex-col w-full px-5 gap-2">
			<li className="hover:bg-slate-400 p-2 rounded">
				<Link to="/">Home</Link>
			</li>
			<li className="hover:bg-slate-400 p-2 rounded">
				<Link to="/about">About us</Link>
			</li>
			<li className="hover:bg-slate-400 p-2 rounded">
				<Link to="/contact">Contact us</Link>
			</li>
		</ul>
	);
};

export default ImportantLinks;
