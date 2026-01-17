const Message = ({ status }) => {
	return (
		<div className="absolute right-10 shadow dark:shadow-secondary/20 p-5 z-50 top-25 bg-slate-50 dark:bg-slate-900">
			<p
				className={`font-semibold text-lg ${
					status === "succeed" ? "text-secondary" : "text-red-600"
				}`}
			>
				Message
			</p>
		</div>
	);
};

export default Message;
