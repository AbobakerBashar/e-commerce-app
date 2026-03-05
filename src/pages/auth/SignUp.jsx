import {
	Form,
	Link,
	Navigate,
	redirect,
	useNavigation,
	useSearchParams,
} from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import toast from "react-hot-toast";
import { auth } from "../../firebase/config";
import FormButton from "../../components/FormButton";
import Input from "../../components/Input";
import { useSelector } from "react-redux";
import { selectUser } from "../../redux/authSlice";
import Loader from "../../components/Loader";

export const action = async ({ request }) => {
	const formData = await request.formData();
	const email = formData.get("email");
	const password = formData.get("password");
	try {
		await createUserWithEmailAndPassword(auth, email, password);
		toast.success("Account created successfully!");
		return redirect("/");
	} catch (err) {
		toast.error(err.message);
		return err;
	}
};

const SignUp = () => {
	const navigation = useNavigation();
	const [searchParams] = useSearchParams();
	const redirectTo = searchParams.get("redirectTo");
	const { email, loading } = useSelector(selectUser);

	if (loading) return <Loader />;

	if (email) return <Navigate to={redirectTo || "/"} />;

	return (
		<div className="h-screen flex-col px-7 pt-10 gap-7 w-full flex items-center justify-center">
			<h3 className="text-secondary font-semibold text-2xl">Sign Up</h3>

			<Form
				replace
				method="POST"
				className="border border-primary max-w-xl w-full p-5 md:p-10 rounded-xl flex flex-col gap-4"
			>
				<Input type="email" placeholder="Email" />
				<Input type="password" placeholder="Password" />
				<FormButton
					btnText="Sign Up"
					disabled={navigation.state === "submitting"}
				/>
			</Form>
			<div className="flex gap-2 font-medium">
				<p>Have an account already?</p>
				<Link to="/login" className="text-secondary hover:underline">
					Login
				</Link>
			</div>
		</div>
	);
};

export default SignUp;
