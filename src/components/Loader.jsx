import { createPortal } from "react-dom";

const Loader = () => {
	return createPortal(
		<div className="absolute bottom-0 top-0 items-center w-full flex right-0 left-0 justify-center gap-2 bg-black/70 z-50">
			<p className="text-2xl text-slate-100">Loading</p>
			<div className="flex gap-2 duration-700 animate-custom items-center mt-1">
				<div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-100 border-t-primary"></div>
			</div>
		</div>,
		document.body
	);
};

export default Loader;
