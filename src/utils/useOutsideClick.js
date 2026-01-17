import { useEffect, useRef } from "react";

export function useOutsideClick(handler) {
	const ref = useRef(null);

	useEffect(() => {
		const handleClick = (e) => {
			if (ref.current && !ref.current.contains(e.target)) handler();
		};
		document.addEventListener("click", handleClick, { capture: true });
		return () =>
			document.removeEventListener("click", handleClick, { capture: true });
	});
	return ref;
}
