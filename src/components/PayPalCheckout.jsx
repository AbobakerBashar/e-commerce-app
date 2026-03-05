import {
	PayPalScriptProvider,
	PayPalButtons,
	FUNDING,
	usePayPalScriptReducer,
} from "@paypal/react-paypal-js";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { clearCart, getCart } from "../redux/cartSlice";
import { formatCurency } from "../utils/formatCurency";
import toast from "react-hot-toast";
import {
	ShieldCheck,
	Lock,
	CreditCard,
	CheckCircle2,
	ChevronDown,
	ChevronUp,
	AlertCircle,
} from "lucide-react";

// Use PayPal sandbox client ID ("sb") for development.
// Set VITE_PAYPAL_CLIENT_ID in .env for production.
const PAYPAL_CLIENT_ID = import.meta.env.VITE_PAYPAL_CLIENT_ID || "sb";

// Loading / error status indicator for PayPal SDK
const PayPalButtonStatus = () => {
	const [{ isPending, isRejected }] = usePayPalScriptReducer();

	if (isPending) {
		return (
			<div className="flex flex-col items-center justify-center py-8 gap-3">
				<div className="size-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
				<p className="text-sm text-slate-400">Loading payment methods...</p>
			</div>
		);
	}

	if (isRejected) {
		return (
			<div className="flex flex-col items-center justify-center py-6 gap-2 text-red-500">
				<AlertCircle className="size-8" />
				<p className="text-sm font-medium">Failed to load payment methods</p>
				<p className="text-xs text-slate-400">
					Please refresh the page and try again
				</p>
			</div>
		);
	}

	return null;
};

const PayPalCheckout = () => {
	const cart = useSelector(getCart);
	const dispatch = useDispatch();
	const [showSummary, setShowSummary] = useState(false);
	const [isProcessing, setIsProcessing] = useState(false);

	const subtotal = cart.reduce(
		(acc, item) => acc + item.quantity * item.price,
		0,
	);
	const shipping = subtotal > 100 ? 0 : 9.99;
	const tax = +(subtotal * 0.08).toFixed(2);
	const totalPrice = subtotal + shipping + tax;

	const initialOptions = {
		"client-id": PAYPAL_CLIENT_ID,
		currency: "USD",
		intent: "capture",
		"enable-funding": "card",
	};

	const createOrder = (data, actions) => {
		setIsProcessing(true);
		return actions.order.create({
			purchase_units: [
				{
					description: "eShop Purchase",
					amount: {
						currency_code: "USD",
						value: totalPrice.toFixed(2),
						breakdown: {
							item_total: {
								currency_code: "USD",
								value: subtotal.toFixed(2),
							},
							shipping: {
								currency_code: "USD",
								value: shipping.toFixed(2),
							},
							tax_total: {
								currency_code: "USD",
								value: tax.toFixed(2),
							},
						},
					},
					items: cart.map((item) => ({
						name: item.title || item.brand || "Product",
						unit_amount: {
							currency_code: "USD",
							value: item.price.toFixed(2),
						},
						quantity: String(item.quantity),
						category: "PHYSICAL_GOODS",
					})),
				},
			],
		});
	};

	const onApprove = (data, actions) => {
		return actions.order.capture().then((details) => {
			setIsProcessing(false);
			const payerName = details.payer.name.given_name;
			toast.success(`Payment successful! Thank you, ${payerName}!`);
			dispatch(clearCart());
		});
	};

	const onError = (err) => {
		setIsProcessing(false);
		console.error("PayPal Checkout Error:", err);
		toast.error("Payment failed. Please try again.");
	};

	const onCancel = () => {
		setIsProcessing(false);
		toast("Payment cancelled.", { icon: "ℹ️" });
	};

	return (
		<div className="mt-10 mb-10 w-full max-w-lg mx-auto px-4">
			<div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
				{/* Header */}
				<div className="bg-gradient-to-r from-primary to-orange-400 px-6 py-4">
					<h3 className="text-xl font-bold text-white flex items-center gap-2">
						<CreditCard className="size-5" />
						Checkout
					</h3>
					<p className="text-orange-100 text-sm mt-1">
						Complete your purchase securely
					</p>
				</div>

				{/* Order Summary Toggle */}
				<div className="border-b border-slate-200 dark:border-slate-700">
					<button
						onClick={() => setShowSummary(!showSummary)}
						className="w-full flex items-center justify-between px-6 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
					>
						<span className="flex items-center gap-2">
							Order Summary ({cart.length}{" "}
							{cart.length === 1 ? "item" : "items"})
						</span>
						{showSummary ? (
							<ChevronUp className="size-4" />
						) : (
							<ChevronDown className="size-4" />
						)}
					</button>

					{/* Collapsible Items List */}
					{showSummary && (
						<div className="px-6 pb-4 space-y-3 max-h-60 overflow-y-auto">
							{cart.map((item) => (
								<div
									key={item.id}
									className="flex items-center justify-between gap-3 text-sm"
								>
									<div className="flex items-center gap-3 min-w-0">
										<img
											src={item?.images?.[0]}
											alt={item.title}
											className="size-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
										/>
										<div className="min-w-0">
											<p className="font-medium text-slate-700 dark:text-slate-200 truncate">
												{item.title || item.brand}
											</p>
											<p className="text-slate-400 text-xs">
												Qty: {item.quantity}
											</p>
										</div>
									</div>
									<p className="font-medium text-slate-700 dark:text-slate-200 shrink-0">
										{formatCurency(item.price * item.quantity)}
									</p>
								</div>
							))}
						</div>
					)}
				</div>

				{/* Price Breakdown */}
				<div className="px-6 py-4 space-y-2 text-sm border-b border-slate-200 dark:border-slate-700">
					<div className="flex justify-between text-slate-500 dark:text-slate-400">
						<span>Subtotal</span>
						<span>{formatCurency(subtotal)}</span>
					</div>
					<div className="flex justify-between text-slate-500 dark:text-slate-400">
						<span>Shipping</span>
						<span>
							{shipping === 0 ? (
								<span className="text-green-500 font-medium">Free</span>
							) : (
								formatCurency(shipping)
							)}
						</span>
					</div>
					<div className="flex justify-between text-slate-500 dark:text-slate-400">
						<span>Tax (8%)</span>
						<span>{formatCurency(tax)}</span>
					</div>
					{shipping > 0 && (
						<p className="text-xs text-primary">
							Add {formatCurency(100 - subtotal)} more for free shipping!
						</p>
					)}
					<div className="flex justify-between pt-2 border-t border-dashed border-slate-300 dark:border-slate-600 text-lg font-bold text-slate-800 dark:text-slate-100">
						<span>Total</span>
						<span>{formatCurency(totalPrice)}</span>
					</div>
				</div>

				{/* PayPal Buttons */}
				<div className="px-6 py-5">
					{isProcessing && (
						<div className="mb-4 flex items-center justify-center gap-2 text-sm text-primary">
							<div className="size-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
							Processing your payment...
						</div>
					)}

					<PayPalScriptProvider options={initialOptions}>
						<PayPalButtonStatus />

						{/* PayPal Button */}
						<div className="mb-3">
							<PayPalButtons
								fundingSource={FUNDING.PAYPAL}
								style={{
									layout: "horizontal",
									color: "gold",
									shape: "pill",
									label: "pay",
									height: 48,
									tagline: false,
								}}
								createOrder={createOrder}
								onApprove={onApprove}
								onError={onError}
								onCancel={onCancel}
								disabled={cart.length === 0}
							/>
						</div>

						{/* Divider */}
						<div className="flex items-center gap-3 my-3">
							<span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
							<span className="text-xs text-slate-400 font-medium uppercase">
								or pay with card
							</span>
							<span className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
						</div>

						{/* Card Button */}
						<PayPalButtons
							fundingSource={FUNDING.CARD}
							style={{
								shape: "pill",
								label: "pay",
								height: 48,
								color: "black",
							}}
							createOrder={createOrder}
							onApprove={onApprove}
							onError={onError}
							onCancel={onCancel}
							disabled={cart.length === 0}
						/>
					</PayPalScriptProvider>
				</div>

				{/* Trust Badges */}
				<div className="px-6 pb-5">
					<div className="flex items-center justify-center gap-6 text-xs text-slate-400 dark:text-slate-500">
						<span className="flex items-center gap-1">
							<Lock className="size-3.5" />
							SSL Encrypted
						</span>
						<span className="flex items-center gap-1">
							<ShieldCheck className="size-3.5" />
							Buyer Protection
						</span>
						<span className="flex items-center gap-1">
							<CheckCircle2 className="size-3.5" />
							Secure Checkout
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};

export default PayPalCheckout;
