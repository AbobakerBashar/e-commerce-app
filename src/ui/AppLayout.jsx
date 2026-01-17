import { Outlet } from "react-router-dom";
import Header from "./header/Header";
const AppLayout = () => {
	return (
		<main className="text-slate-700 min-h-screen dark:text-slate-50 bg-slate-50 dark:bg-slate-900">
			<Header />
			<Outlet />
		</main>
	);
};

export default AppLayout;
