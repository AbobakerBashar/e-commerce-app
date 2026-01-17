import { Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
	closeMenu,
	getMenuStatus,
	openMenu,
} from "../../redux/header/menuSlice";

const MenuIcon = () => {
	const dispatch = useDispatch();
	const isOpen = useSelector(getMenuStatus);

	const handleOpenMenu = () => {
		dispatch(openMenu());
	};
	const handleCloseMenu = () => {
		dispatch(closeMenu());
	};

	return (
		<div className="w-12 h-12 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-600 transition duration-300 rounded-full cursor-pointer">
			{isOpen ? (
				<X onClick={handleCloseMenu} className="size-9" />
			) : (
				<Menu onClick={handleOpenMenu} className="size-9" />
			)}
		</div>
	);
};

export default MenuIcon;
