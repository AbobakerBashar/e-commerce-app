export const formatCurency = (num) => {
	const formater = new Intl.NumberFormat("en", {
		notation: "compact",
		style: "currency",
		currency: "usd",
	});
	return formater.format(num);
};
