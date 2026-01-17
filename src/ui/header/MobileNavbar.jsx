import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { closeMenu, getMenuStatus } from "../../redux/header/menuSlice";
import AuthBtn from "./AuthBtn";
import CartIcon from "./CartIcon";
import { useOutsideClick } from "../../utils/useOutsideClick";

const MobileNavbar = () => {
	const dispatch = useDispatch();
	const isOpen = useSelector(getMenuStatus);

	const handleCloseMenu = () => {
		dispatch(closeMenu());
	};

	const ref = useOutsideClick(handleCloseMenu);

	return (
		<div
			ref={ref}
			className={`lg:hidden flex flex-col absolute -z-40 bg-slate-50 dark:bg-slate-900 right-0 top-20 p-10 dark:shadow-secondary/10 items-center gap-7 shadow h-screen w-[250px] transform translate-x-0 transition duration-300 ${
				!isOpen ? "translate-x-100" : ""
			}`}
		>
			<NavLink
				to="/"
				onClick={handleCloseMenu}
				className={({ isActive }) =>
					`font-semibold py-1.5 w-full text-center hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Home
			</NavLink>
			<NavLink
				to="shop"
				onClick={handleCloseMenu}
				className={({ isActive }) =>
					`font-semibold py-1.5 w-full text-center hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Shop
			</NavLink>
			<NavLink
				to="about"
				onClick={handleCloseMenu}
				className={({ isActive }) =>
					`font-semibold py-1.5 w-full text-center hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				About Us
			</NavLink>
			<NavLink
				to="contact"
				onClick={handleCloseMenu}
				className={({ isActive }) =>
					`font-semibold py-1.5 w-full text-center hover:text-primary hover:bg-slate-200 transition rounded dark:hover:bg-slate-600 duration-300 ${
						isActive ? "text-primary bg-slate-200 dark:bg-slate-600" : ""
					}`
				}
			>
				Contact
			</NavLink>
			<CartIcon mobile={true} handleCloseMenu={handleCloseMenu} />
			<AuthBtn mobile={true} handleCloseMenu={handleCloseMenu} />
		</div>
	);
};

export default MobileNavbar;
