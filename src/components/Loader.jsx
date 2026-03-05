import { createPortal } from "react-dom";
import { ShoppingBag } from "lucide-react";

const Loader = () => {
	return createPortal(
		<div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
			<div className="flex flex-col items-center gap-5">
				{/* Animated icon */}
				<div className="relative flex items-center justify-center">
					<div className="absolute h-20 w-20 animate-ping rounded-full bg-primary/20" />
					<div className="absolute h-20 w-20 animate-spin rounded-full border-4 border-transparent border-t-primary border-r-primary" />
					<ShoppingBag className="text-white" size={28} />
				</div>

				{/* Bouncing dots */}
				<div className="flex items-center gap-1.5">
					<span
						className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce"
						style={{ animationDelay: "0ms" }}
					/>
					<span
						className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce"
						style={{ animationDelay: "150ms" }}
					/>
					<span
						className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce"
						style={{ animationDelay: "300ms" }}
					/>
				</div>

				<p className="text-sm font-medium tracking-widest text-slate-300 uppercase">
					Loading
				</p>
			</div>
		</div>,
		document.body,
	);
};

export default Loader;
