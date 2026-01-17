import Logo from "./Logo";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";
import CartIcon from "./CartIcon";
import AuthBtn from "./AuthBtn";
import MenuIcon from "./MenuIcon";
import Theme from "./Theme";

const Header = () => {
	return (
		<header className="shadow z-40 fixed left-0 right-0 lg:gap-4 h-20 flex items-center px-8 md:px-12 dark:shadow-secondary/10 justify-between bg-slate-50 dark:bg-slate-900 lg:px-18">
			<Logo />
			<DesktopNavbar />

			<div className="lg:flex hidden items-center gap-4">
				<CartIcon />
				<AuthBtn />
				<Theme />
			</div>
			<div className="flex lg:hidden items-center gap-1">
				<MenuIcon />
				<Theme />
			</div>
			<MobileNavbar />
		</header>
	);
};

export default Header;
