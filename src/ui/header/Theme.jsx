import { useDispatch, useSelector } from "react-redux";
import { darkMode, geteMode, lightMode } from "../../redux/header/themeSlice";
import { Moon, Sun } from "lucide-react";

const Theme = () => {
	const isDark = useSelector(geteMode) === "dark";
	const dispatch = useDispatch();

	return (
		<div className=" flex bg-slate-900 dark:bg-slate-50 py-2 gap-2 rounded-full px-3 transition duration-300 ease-in-out">
			<Moon
				onClick={() => dispatch(darkMode())}
				className={`size-7 cursor-pointer transition duration-300 ${
					isDark ? "text-slate-600" : "text-slate-700 hover:text-slate-200"
				}`}
			/>

			<Sun
				onClick={() => dispatch(lightMode())}
				className={`size-7 cursor-pointer ${
					isDark ? "text-slate-400 hover:text-slate-600" : "text-slate-200"
				} transition duration-300`}
			/>
		</div>
	);
};

export default Theme;
