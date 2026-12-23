
import { useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import "./Cart.css";

const SHIPPING_FEE = 5;
const TAX_RATE = 0.05;

const paymentMethods = [
    {
        id: "kbz",
        name: "KBZ Pay",
        qrImage: "/images/payment/kbz-qr.jpg",
    },
    {
        id: "aya",
        name: "AYA Pay",
        qrImage: "/images/payment/aya-qr.jpg",
    },
    {
        id: "wave",
        name: "Wave Money",
        qrImage: "/images/payment/wave-qr.jpg",
    },
];

function Cart({
    cartItems,
    cartSaveStatus,
    cartQuantityError,
    onUpdateQuantity,
    onRemoveItem,
    onClearCart,
    onCheckout,
    showToast,
}) {
    const [shippingAddress, setShippingAddress] = useState({
        fullName: "",
        address: "",
    });

    const [savedAddress, setSavedAddress] = useState(null);
    const [addressError, setAddressError] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("kbz");
    const [verificationCode, setVerificationCode] = useState("");
    const [checkoutError, setCheckoutError] = useState("");
    const [isPending, setIsPending] = useState(false);

    // Get complete product information
    const cartProducts = cartItems
        .map((item) => {
            const product = products.find(
                (product) => product.id === item.product_id
            );

            if (!product) {
                return null;
            }

            return {
                ...product,
                quantity: item.quantity,
                itemTotal: product.price * item.quantity,
            };
        })
        .filter(Boolean);

    // Calculate order summary
    const totalQuantity = cartProducts.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const handleRemoveItem = (productId) => {
        onRemoveItem(productId);
        showToast("success", "Product removed from cart.");
    };

    const handleClearCartClick = () => {
        onClearCart();
        showToast("success", "Cart cleared successfully.");
    };

    const subtotal = cartProducts.reduce(
        (total, item) => total + item.itemTotal,
        0
    );

    const shipping = cartProducts.length > 0 ? SHIPPING_FEE : 0;
    const tax = subtotal * TAX_RATE;
    const grandTotal = subtotal + shipping + tax;

    const currency = cartProducts[0]?.currency || "$";

    // Save shipping address
    const handleSaveAddress = (event) => {
        event.preventDefault();

        const fullName = shippingAddress.fullName.trim();
        const address = shippingAddress.address.trim();

        if (!fullName || !address) {
            setAddressError("Please enter your full name and address.");
            return;
        }

        const addressData = {
            fullName,
            address,
        };

        setSavedAddress(addressData);
        setShippingAddress(addressData);
        setAddressError("");
        showToast("success", "Shipping address saved successfully.");
    };

    const selectedPayment = paymentMethods.find(
        (method) => method.id === paymentMethod
    );

    // Checkout validation
    const handleCheckout = () => {
        setCheckoutError("");

        if (cartProducts.length === 0) {
            setCheckoutError("Your cart is empty.");
            return;
        }

        // Validate current product stock
        const hasInvalidStock = cartProducts.some(
            (item) =>
                item.stock < item.quantity ||
                item.stock <= 0
        );

        if (hasInvalidStock) {
            setCheckoutError(
                "Some products have insufficient stock. Please review your cart."
            );
            return;
        }

        if (!savedAddress) {
            setCheckoutError(
                "Please save your shipping address first."
            );
            return;
        }

        if (
            !paymentMethods.some(
                (method) => method.id === paymentMethod
            )
        ) {
            setCheckoutError("Please select a payment method.");
            return;
        }

        if (!/^\d{6}$/.test(verificationCode.trim())) {
            setCheckoutError(
                "Please enter a valid 6-digit demo verification code."
            );
            return;
        }

        // Accept demo submission before clearing the cart
        const isAccepted = onCheckout();

        if (isAccepted) {
            setIsPending(true);
            setVerificationCode("");
        } else {
            setCheckoutError(
                "Your demo checkout could not be submitted."
            );
        }
    };

    // Pending verification screen
    if (isPending) {
        return (
            <section className="container py-5">
                <div className="cart-pending-card text-center mx-auto">
                    <div className="pending-icon mb-3">⌛</div>

                    <h2 className="fw-bold mb-3">
                        Payment Verification Pending
                    </h2>

                    <p className="text-secondary mb-4">
                        Your demo checkout has been submitted.
                        Payment verification is still pending.
                        No real payment has been processed.
                    </p>

                    <Link to="/products" className="btn btn-sea-green">
                        Continue Shopping
                    </Link>
                </div>
            </section>
        );
    }

    // Empty cart
    if (cartProducts.length === 0) {
        return (
            <section className="container py-5">
                <div className="cart-empty text-center">
                    <div className="empty-cart-icon mb-3">🛒</div>

                    <h2 className="fw-bold mb-2">
                        Your Cart is Empty
                    </h2>

                    <p className="text-secondary mb-4">
                        You haven't added any products yet.
                    </p>

                    <Link to="/products" className="btn btn-sea-green">
                        Browse Products
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="container py-5 cart-page">
            <div className="mb-4">
                <h2 className="fw-bold mb-2">Shopping Cart</h2>
                <p className="text-secondary">
                    Review your items before checkout.
                </p>
            </div>
            {cartQuantityError && (
                <div className="alert alert-danger py-2" role="alert">
                    {cartQuantityError}
                </div>
            )}
            {cartSaveStatus === "saving" && (
                <div className="alert alert-info py-2" role="status">
                    Saving cart...
                </div>
            )}

            {cartSaveStatus === "saved" && (
                <div className="alert alert-success py-2" role="status">
                    Cart saved automatically.
                </div>
            )}

            {cartSaveStatus === "error" && (
                <div className="alert alert-danger py-2" role="alert">
                    Unable to save cart. Please check your browser storage.
                </div>
            )}
            {checkoutError && (
                <div className="alert alert-danger" role="alert">
                    {checkoutError}
                </div>
            )}

            <div className="row g-4">
                {/* Cart Items */}
                <div className="col-12 col-lg-8">
                    <div className="cart-section">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-bold mb-0">
                                Cart Items ({totalQuantity})
                            </h5>

                            <button
                                type="button"
                                className="btn btn-outline-danger btn-sm"
                                onClick={handleClearCartClick}
                            >
                                Clear Cart
                            </button>
                        </div>

                        <div className="d-flex flex-column gap-3">
                            {cartProducts.map((product) => (
                                <div className="cart-item" key={product.id}>
                                    <div className="row align-items-center g-3">
                                        <div className="col-4 col-sm-3">
                                            <div className="cart-product-image">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-8 col-sm-9">
                                            <div className="d-flex justify-content-between gap-2">
                                                <div>
                                                    <h6 className="fw-bold mb-1">
                                                        {product.name}
                                                    </h6>

                                                    <p className="text-secondary small mb-2">
                                                        {product.currency}
                                                        {product.price.toFixed(2)} each
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="btn btn-link text-danger p-0 align-self-start"
                                                    onClick={() => handleRemoveItem(product.id)}
                                                    aria-label={`Remove ${product.name}`}
                                                >
                                                    Remove
                                                </button>
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                                                <div className="d-flex align-items-center gap-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() =>
                                                            onUpdateQuantity(
                                                                product.id,
                                                                product.quantity - 1
                                                            )
                                                        }
                                                        disabled={product.quantity <= 1}
                                                        aria-label="Decrease quantity"
                                                    >
                                                        −
                                                    </button>

                                                    <span className="fw-bold">
                                                        {product.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() =>
                                                            onUpdateQuantity(
                                                                product.id,
                                                                product.quantity + 1
                                                            )
                                                        }
                                                        disabled={
                                                            product.quantity >= product.stock
                                                        }
                                                        aria-label="Increase quantity"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <strong className="product-price">
                                                    {product.currency}
                                                    {product.itemTotal.toFixed(2)}
                                                </strong>
                                            </div>

                                            <small className="text-secondary">
                                                Stock available: {product.stock}
                                            </small>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="d-flex flex-wrap gap-2 mt-4">
                            <Link
                                to="/products"
                                className="btn btn-outline-secondary"
                            >
                                Continue Shopping
                            </Link>
                        </div>

                    </div>

                    {/* Shipping Address */}
                    <div className="cart-section mt-4">
                        <h5 className="fw-bold mb-3">
                            Shipping Address
                        </h5>

                        {savedAddress && (
                            <div className="alert alert-success">
                                <strong>Saved Address</strong>
                                <p className="mb-0 mt-1">
                                    {savedAddress.fullName}
                                </p>
                                <p className="mb-0">
                                    {savedAddress.address}
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSaveAddress}>
                            <div className="mb-3">
                                <label
                                    htmlFor="fullName"
                                    className="form-label fw-semibold"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="fullName"
                                    type="text"
                                    className="form-control"
                                    value={shippingAddress.fullName}
                                    onChange={(event) =>
                                        setShippingAddress((prev) => ({
                                            ...prev,
                                            fullName: event.target.value,
                                        }))
                                    }
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label
                                    htmlFor="shippingAddress"
                                    className="form-label fw-semibold"
                                >
                                    Full Address
                                </label>

                                <textarea
                                    id="shippingAddress"
                                    className="form-control"
                                    rows="3"
                                    value={shippingAddress.address}
                                    onChange={(event) =>
                                        setShippingAddress((prev) => ({
                                            ...prev,
                                            address: event.target.value,
                                        }))
                                    }
                                    placeholder="Enter your complete shipping address"
                                    required
                                />
                            </div>

                            {addressError && (
                                <p className="text-danger small">
                                    {addressError}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="btn btn-outline-success"
                            >
                                Save Address
                            </button>
                        </form>
                    </div>
                </div>

                {/* Order Summary and Payment */}
                <div className="col-12 col-lg-4">
                    <div className="cart-section order-summary">
                        <h5 className="fw-bold mb-4">
                            Order Summary
                        </h5>

                        <div className="summary-row">
                            <span>Total Quantity</span>
                            <span>{totalQuantity}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>
                                {currency}{subtotal.toFixed(2)}
                            </span>
                        </div>

                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>
                                {currency}{shipping.toFixed(2)}
                            </span>
                        </div>

                        <div className="summary-row">
                            <span>Tax (5%)</span>
                            <span>
                                {currency}{tax.toFixed(2)}
                            </span>
                        </div>

                        <hr />

                        <div className="summary-row summary-total">
                            <strong>Total</strong>
                            <strong className="product-price">
                                {currency}{grandTotal.toFixed(2)}
                            </strong>
                        </div>
                    </div>

                    {/* Payment */}
                    <div className="cart-section mt-4">
                        <h5 className="fw-bold mb-3">
                            Payment Method
                        </h5>

                        <div className="d-flex flex-column gap-2 mb-3">
                            {paymentMethods.map((method) => (
                                <label
                                    className={`payment-option ${paymentMethod === method.id
                                        ? "selected"
                                        : ""
                                        }`}
                                    key={method.id}
                                >
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={method.id}
                                        checked={paymentMethod === method.id}
                                        onChange={() =>
                                            setPaymentMethod(method.id)
                                        }
                                    />

                                    <span className="fw-semibold">
                                        {method.name}
                                    </span>
                                </label>
                            ))}
                        </div>

                        <div className="payment-demo-box text-center mb-3">
                            <div className="demo-qr-placeholder mx-auto mb-2">
                                <img className="img img-fluid"
                                    src={selectedPayment.qrImage}
                                    alt={`${selectedPayment.name} Demo QR Code`}
                                />
                            </div>

                            <strong>
                                {selectedPayment.name}
                            </strong>

                            <p className="small text-secondary mb-0 mt-1">
                                Demo payment information only.
                                No real QR code or payment account is provided.
                            </p>
                        </div>

                        <div className="mb-3">
                            <label
                                htmlFor="verificationCode"
                                className="form-label fw-semibold"
                            >
                                Payment Verification Code
                            </label>

                            <input
                                id="verificationCode"
                                type="text"
                                inputMode="numeric"
                                maxLength="6"
                                className="form-control"
                                placeholder="Enter 6-digit demo code"
                                value={verificationCode}
                                onChange={(event) =>
                                    setVerificationCode(
                                        event.target.value.replace(/\D/g, "")
                                    )
                                }
                            />

                            <small className="text-secondary">
                                Enter any 6-digit code for this demo.
                            </small>
                        </div>

                        <button
                            type="button"
                            className="btn btn-sea-green w-100"
                            onClick={handleCheckout}
                        >
                            Submit Demo Checkout
                        </button>

                        <p className="text-secondary small mt-3 mb-0">
                            This is a demo checkout. No actual payment
                            will be processed.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Cart;
