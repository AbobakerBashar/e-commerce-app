import React from "react";
import Logo from "./Logo";
import ImportantLinks from "./ImportantLinks";
import SocialLinks from "./SocialLinks";

const Footer = () => {
	return (
		<footer className="min-h-[40vh] bg-slate-900 dark:bg-amber-950 text-slate-100 p-4 md:p-12 grid grid-cols-2 md:grid-cols-3  items-center">
			<Logo />
			<ImportantLinks />
			<SocialLinks />
		</footer>
	);
};

export default Footer;
