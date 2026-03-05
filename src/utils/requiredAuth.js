import { redirect } from "react-router-dom";
import store from "../redux/store";

export const requiredAuth = ({ message, redirectTo }) => {
	const email = store.getState().auth.email;
	if (!email)
		throw redirect(`/login?message=${message}&redirectTo=${redirectTo}`);
};
