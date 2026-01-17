import { createContext, useContext, useEffect, useState } from "react";

import { useDispatch } from "react-redux";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { clearUserEmail, setUserEmail } from "../redux/authSlice";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [email, setEmail] = useState("");
	const dispatch = useDispatch();

	useEffect(() => {
		const unsbscripe = onAuthStateChanged(auth, (user) => {
			if (!user) {
				dispatch(clearUserEmail());
				return;
			}
			setEmail(user?.email);
			dispatch(setUserEmail(email));
		});
		return () => unsbscripe();
	}, [dispatch, email]);

	return (
		<AuthContext.Provider value={{ setEmail }}>{children}</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined)
		throw new Error("Auth context was used ouside of auth provider");
	return context;
};
