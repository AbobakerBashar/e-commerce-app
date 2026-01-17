import { NavLink } from "react-router-dom";

const DesktopNavbar = () => {
	return (
		<div className="lg:flex hidden items-center gap-1.5">
			<NavLink
				to="/"
				className={({ isActive }) =>
					`font-semibold px-2 py-1.5 hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Home
			</NavLink>
			<NavLink
				to="shop"
				className={({ isActive }) =>
					`font-semibold px-2 py-1.5 hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Shop
			</NavLink>
			<NavLink
				to="about"
				className={({ isActive }) =>
					`font-semibold px-2 py-1.5 hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				About Us
			</NavLink>
			<NavLink
				to="contact"
				className={({ isActive }) =>
					`font-semibold px-2 py-1.5 hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Contact
			</NavLink>
		</div>
	);
};

export default DesktopNavbar;
