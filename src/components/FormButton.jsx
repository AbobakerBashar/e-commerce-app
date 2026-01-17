const FormButton = ({ btnText, disabled }) => {
	return (
		<button
			disabled={disabled}
			className={`h-16 px-3 w-full bg-primary text-slate-50 font-medium cursor-pointer hover:scale-105 text-lg transition duration-300 rounded-full ${
				disabled ? "opacity-50" : ""
			}`}
		>
			{btnText}
		</button>
	);
};

export default FormButton;
