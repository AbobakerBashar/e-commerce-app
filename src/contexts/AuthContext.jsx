import { createContext, useContext, useEffect } from "react";

import { useDispatch } from "react-redux";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { clearUserEmail, setUserEmail } from "../redux/authSlice";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const dispatch = useDispatch();

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (user) => {
			if (!user) {
				dispatch(clearUserEmail());
				return;
			}
			dispatch(setUserEmail(user.email));
		});
		return () => unsubscribe();
	}, [dispatch]);

	return <AuthContext.Provider value={{}}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined)
		throw new Error("Auth context was used ouside of auth provider");
	return context;
};
