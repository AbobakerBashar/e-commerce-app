const AboutUs = () => {
	return (
		<section className="pt-30 max-w-4xl mx-auto px-4 pb-8">
			<h1 className="text-4xl font-bold mb-6">About Us</h1>

			<p className="text-slate-500 leading-7 mb-6">
				Welcome to
				<strong>
					<span className="text-secondary"> e</span>
					<span className="text-primary">Shop </span>
				</strong>
				— your trusted place for high-quality products delivered with care. We
				are passionate about offering amazing products at fair prices, with a
				focus on simplicity, reliability, and customer satisfaction.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">Our Story</h2>
			<p className="text-slate-500 leading-7 mb-6">
				We started <strong>eShop</strong> because we believe online shopping
				should be simple and enjoyable. Our team works hard to curate products
				that solve real problems and bring value to your daily life.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">Why Choose Us?</h2>
			<ul className="list-disc list-pr pl-6 text-slate-500 leading-7 space-y-2">
				<li>High-quality and carefully selected products</li>
				<li>Fast, reliable shipping</li>
				<li>Fair pricing — no hidden fees</li>
				<li>Dedicated customer support</li>
			</ul>

			<h2 className="text-2xl font-semibold mt-8 mb-3">Get in Touch</h2>
			<p className="text-slate-500 leading-7">
				Have questions? We'd love to help! Reach us at{" "}
				<span className="font-semibold">support@eshop.com</span>.
			</p>
		</section>
	);
};

export default AboutUs;
