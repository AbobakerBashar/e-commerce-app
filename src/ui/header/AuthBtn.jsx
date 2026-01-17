import { NavLink } from "react-router-dom";
import { auth } from "../../firebase/config";
import { signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { clearUserEmail, selectUser } from "../../redux/authSlice";
import { useAuth } from "../../contexts/AuthContext";

const AuthBtn = ({ mobile, handleCloseMenu }) => {
	const { email, loading } = useSelector(selectUser);
	const { setEmail } = useAuth();
	const dispatch = useDispatch();
	const logOut = async () => {
		try {
			await signOut(auth);
			setEmail("");
			dispatch(clearUserEmail());
		} catch (error) {
			console.log(error);
		}
		handleCloseMenu?.();
	};

	return (
		<>
			{email ? (
				<button
					onClick={logOut}
					disabled={loading}
					className={`hover:text-slate-50 transition duration-300 px-4 py-2 font-semibold ${
						loading ? "cursor-not-allowed" : "cursor-pointer"
					} ${
						mobile
							? "rounded w-full text-center bg-primary hover:scale-105 text-slate-50 py-3"
							: "rounded-full text-primary hover:bg-primary border-2 border-primary"
					}`}
				>
					Logout
				</button>
			) : (
				<NavLink
					to="login"
					onClick={() => handleCloseMenu?.()}
					className={({ isActive }) =>
						` hover:text-slate-50 transition duration-300 px-4 py-2 font-semibold ${
							isActive ? "bg-primary text-slate-50" : ""
						} ${
							mobile
								? "rounded w-full text-center bg-primary hover:scale-105 text-slate-50 py-3"
								: "rounded-full text-primary hover:bg-primary border-2 border-primary"
						}`
					}
				>
					Login
				</NavLink>
			)}
		</>
	);
};

export default AuthBtn;
