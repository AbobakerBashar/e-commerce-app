const Input = ({ type, placeholder }) => {
	return (
		<input
			type={type}
			name={type}
			placeholder={placeholder}
			className="h-16 px-3 w-full border border-primary focus:outline-0 caret-primary placeholder:text-secondary text-secondary rounded-full"
		/>
	);
};

export default Input;
