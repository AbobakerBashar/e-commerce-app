import Input from "./Input";

const ContactForm = () => {
	return (
		<form className="flex flex-col gap-3 border border-slate-300 dark:border-slate-700 rounded p-4 md:p-8 w-full max-w-md">
			<h2 className="font-semibold text-xl my-2 text-center">Contact us</h2>
			<input
				type="text"
				id="name"
				placeholder="Full Name"
				className="border border-slate-300 dark:border-slate-700 p-2.5 rounded outline-0"
			/>
			<input
				type="email"
				id="email"
				placeholder="Email"
				className="border border-slate-300 dark:border-slate-700 p-2.5 rounded outline-0"
			/>

			<input
				type="text"
				id="subject"
				placeholder="Subject"
				className="border border-slate-300 dark:border-slate-700 p-2.5 rounded outline-0"
			/>

			<textarea
				id="message"
				placeholder="Message"
				className="border border-slate-300 dark:border-slate-700 p-2.5 rounded outline-0 h-30"
			/>
			<button className="mt-2 bg-secondary cursor-pointer py-3 rounded text-slate-50 font-medium">
				Send
			</button>
		</form>
	);
};

export default ContactForm;
