import { redirect } from "react-router-dom";
import store from "../redux/store";

export const requiredAuth = ({ message, redirectTo }) => {
	const user = store.getState().auth.user;
	// console.log(user);
	if (!user)
		throw redirect(`/login?message=${message}&redirectTo=${redirectTo}`);
};
