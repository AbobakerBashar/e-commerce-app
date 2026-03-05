import google_logo from "/images/google_logo.jpg";

import {
	Form,
	Link,
	Navigate,
	redirect,
	useNavigation,
	useSearchParams,
} from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { auth } from "../../firebase/config";
import Input from "../../components/Input";
import FormButton from "../../components/FormButton";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/authSlice";
import Loader from "../../components/Loader";

export const action = async ({ request }) => {
	const formData = await request.formData();
	const email = formData.get("email");
	const password = formData.get("password");
	const pathName = new URL(request.url).searchParams.get("redirectTo");

	try {
		await signInWithEmailAndPassword(auth, email, password);
		toast.success("Logged in successfully!");
		return redirect(pathName);
	} catch (error) {
		toast.error(error.message);
		return error.message;
	}
};

const Login = () => {
	const [searchParams] = useSearchParams();
	const navigation = useNavigation();
	const message = searchParams.get("message");
	const redirectTo = searchParams.get("redirectTo");
	const { email, loading } = useSelector(selectUser);

	if (loading) return <Loader />;

	if (email) return <Navigate to={redirectTo || "/"} />;

	return (
		<div className="h-full flex-col px-8 pt-23 gap-5 w-full flex items-center justify-center pb-8">
			<h3 className="text-secondary font-semibold text-2xl">Login</h3>
			{message && (
				<h3 className="font-medium text-lg text-red-700">{message}</h3>
			)}
			<Form
				replace
				method="POST"
				className="border border-primary max-w-xl w-full p-5 rounded-xl flex flex-col gap-3"
			>
				<Input type="email" placeholder="Email" />
				<Input type="password" placeholder="Password" />
				<FormButton
					btnText="Login"
					disabled={navigation.state === "submitting"}
				/>
			</Form>
			<div className="flex max-w-xl gap-3 border border-primary w-full items-center justify-center rounded-full h-16">
				<img src={google_logo} alt="Google logo" />
				<p className="text-lg text-secondary cursor-pointer font-medium hover:underline">
					Go With Google
				</p>
			</div>
			<div className="flex md:gap-2 font-medium flex-col md:flex-row">
				<p>Do not have an account?</p>
				<Link to="/signup" className="text-secondary hover:underline">
					Create new account
				</Link>
			</div>
		</div>
	);
};

export default Login;
