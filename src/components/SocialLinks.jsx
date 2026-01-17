import { Facebook, InstagramIcon, Twitter, Youtube } from "lucide-react";

const SocialLinks = () => {
	return (
		<ul className="flex flex-col w-full  gap-1 md:gap-2">
			<li className="flex gap-2 items-center hover:bg-slate-400 p-2 rounded cursor-pointer">
				<Youtube />
				<span>YouTub</span>
			</li>
			<li className="flex gap-2 items-center hover:bg-slate-400 p-2 rounded cursor-pointer">
				<InstagramIcon />
				<span>Instagaram</span>
			</li>
			<li className="flex gap-2 items-center hover:bg-slate-400 p-2 rounded cursor-pointer">
				<Facebook />
				<span>Facebook</span>
			</li>
			<li className="flex gap-2 items-center hover:bg-slate-400 p-2 rounded cursor-pointer">
				<Twitter />
				<span>Twittere</span>
			</li>
		</ul>
	);
};

export default SocialLinks;
