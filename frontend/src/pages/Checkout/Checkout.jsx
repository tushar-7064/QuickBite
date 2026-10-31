
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimes, FaArrowRight } from "react-icons/fa";
import { useCartContext } from "../../context/CartContext";
import { getFoodImage } from "../../utils/imageHelper";
import "./Checkout.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    deliveryFee,
    total,
    clearCart,
  } = useCartContext();

  const [selectedPayment, setSelectedPayment] = useState("upi");
  const [selectedBank, setSelectedBank] = useState("");
  const [isPaying, setIsPaying] = useState(false);

  // ==========================================
  // PAYMENT SUCCESSFUL POPUP STATE
  // ==========================================
  const [completedOrder, setCompletedOrder] = useState(null);
  const [paymentSuccessPopup, setPaymentSuccessPopup] = useState({
    show: false,
    order: null,
    orderId: "",
    paymentId: "",
    amount: 0,
    paymentMethod: "",
  });

  const handleCloseSuccessPopup = (destination = "orders") => {
    clearCart();
    setPaymentSuccessPopup({
      show: false,
      order: null,
      orderId: "",
      paymentId: "",
      amount: 0,
      paymentMethod: "",
    });

    if (destination === "restaurants") {
      navigate("/restaurants");
    } else {
      navigate("/orders");
    }
  };

  const [addressData, setAddressData] = useState({
    location: "",
    building: "",
    address: "",
    addressType: "Home",
    name: "",
    contact: "",
    orderForSomeoneElse: false,
  });

  const [giftCard, setGiftCard] = useState({
    code: "",
    pin: "",
  });

  const taxes = Math.round(Number(subtotal || 0) * 0.05);
  const grandTotal = Number(total || 0) + taxes;

  const handleAddressChange = (e) => {
    const { name, value, type, checked } = e.target;

    setAddressData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handlePaymentChange = (payment) => {
    setSelectedPayment(payment);

    if (payment !== "netbanking") {
      setSelectedBank("");
    }
  };

  const getPaymentName = () => {
    switch (selectedPayment) {
      case "upi":
        return "UPI";
      case "qr":
        return "QR Code";
      case "credit-card":
        return "Credit Card";
      case "debit-card":
        return "Debit Card";
      case "netbanking":
        return selectedBank
          ? `Net Banking - ${selectedBank}`
          : "Net Banking";
      case "wallet":
        return "Wallet";
      case "add-card":
        return "New Card";
      case "gift-card":
        return "Gift Card / E-Voucher";
      default:
        return "Online Payment";
    }
  };

  const validateCheckout = () => {
    if (!addressData.building.trim()) {
      alert("Please enter your Building / House / Flat / Floor No.");
      return false;
    }

    if (!addressData.address.trim()) {
      alert("Please enter your complete address.");
      return false;
    }

    if (!addressData.name.trim()) {
      alert("Please enter your name.");
      return false;
    }

    if (!/^[6-9]\d{9}$/.test(addressData.contact.trim())) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return false;
    }

    if (selectedPayment === "netbanking" && !selectedBank) {
      alert("Please select your bank.");
      return false;
    }

    if (selectedPayment === "gift-card") {
      if (!giftCard.code.trim() || !giftCard.pin.trim()) {
        alert("Please enter your Gift Card / E-Voucher details.");
        return false;
      }

      alert("Gift Card payment is not integrated yet.");
      return false;
    }

    if (selectedPayment === "qr") {
      alert("QR Code payment requires a separate QR payment integration.");
      return false;
    }

    return true;
  };

  const getToken = () => localStorage.getItem("token");

  const getSavedUser = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  };

  const getJsonResponse = async (response) => {
    const contentType = response.headers.get("content-type") || "";
    const text = await response.text();

    if (!contentType.includes("application/json")) {
      console.error("Non-JSON server response:", text.slice(0, 500));
      throw new Error(
        "Invalid server response. Check that your backend is running on port 5001."
      );
    }

    try {
      return JSON.parse(text);
    } catch {
      throw new Error("The server returned invalid JSON.");
    }
  };

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const scriptUrl =
        "https://checkout.razorpay.com/v1/checkout.js";

      const existingScript = document.querySelector(
        `script[src="${scriptUrl}"]`
      );

      if (existingScript) {
        existingScript.addEventListener("load", () => resolve(true), {
          once: true,
        });
        existingScript.addEventListener("error", () => resolve(false), {
          once: true,
        });

        if (window.Razorpay) resolve(true);
        return;
      }

      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const createRazorpayOrder = async (token) => {
    const response = await fetch(
      `${API_URL}/api/payment/create-order`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          amount: grandTotal,
          paymentMethod: selectedPayment,
        }),
      }
    );

    const data = await getJsonResponse(response);

    if (!response.ok || !data.success || !data.order?.id) {
      throw new Error(
        data.message || "Unable to create Razorpay order."
      );
    }

    return data.order;
  };

  const verifyPayment = async (paymentResponse, token) => {
    const response = await fetch(
      `${API_URL}/api/payment/verify`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          razorpay_order_id: paymentResponse.razorpay_order_id,
          razorpay_payment_id: paymentResponse.razorpay_payment_id,
          razorpay_signature: paymentResponse.razorpay_signature,
        }),
      }
    );

    const data = await getJsonResponse(response);

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Payment verification failed.");
    }

    return data;
  };

  const createQuickBiteOrder = async (paymentResponse, token, verifiedMethod) => {
    const user = getSavedUser();

    const orderData = {
      userId: user?._id || user?.id || undefined,

      customer: {
        name: addressData.name.trim(),
        email: user?.email || "",
        phone: addressData.contact.trim(),
      },

      items: cartItems.map((item) => ({
        id: item.id || item._id || item.foodId,
        name: item.name || item.title || "Food Item",
        price: Number(item.price || 0),
        quantity: Number(item.quantity || 1),
        image: item.image || item.img || "",
        restaurant:
          item.restaurant || item.restaurantName || "QuickBite",
      })),

      subtotal: Number(subtotal || 0),
      deliveryFee: Number(deliveryFee || 0),
      taxes: Number(taxes || 0),
      total: Number(grandTotal || 0),

      paymentMethod: verifiedMethod || getPaymentName(),
      paymentStatus: "Paid",
      paymentId: paymentResponse.razorpay_payment_id,
      razorpayOrderId: paymentResponse.razorpay_order_id,

      address: {
        name: addressData.name.trim(),
        contact: addressData.contact.trim(),
        building: addressData.building.trim(),
        address: addressData.address.trim(),
        location: addressData.location,
        addressType: addressData.addressType,
        city: "Pune",
        state: "Maharashtra",
        pincode: "",
        someoneElse: addressData.orderForSomeoneElse,
      },

      status: "New",
    };

    const response = await fetch(`${API_URL}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(orderData),
    });

    const data = await getJsonResponse(response);

    if (!response.ok || !data.success || !data.order) {
      console.error("Order creation failed:", data);

      throw new Error(
        data.message ||
        `Payment succeeded, but saving the order failed. Keep your payment ID: ${paymentResponse.razorpay_payment_id}`
      );
    }

    return data.order;
  };

  const openRazorpayCheckout = async () => {
    const token = getToken();

    if (!token) {
      alert("Please login before placing an order.");
      navigate("/login");
      return;
    }

    const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

    if (!razorpayKey) {
      alert(
        "Razorpay Key ID is missing. Add VITE_RAZORPAY_KEY_ID to your frontend .env file."
      );
      return;
    }

    setIsPaying(true);

    try {
      const loaded = await loadRazorpayScript();

      if (!loaded || !window.Razorpay) {
        throw new Error(
          "Razorpay could not load. Check your internet connection."
        );
      }

      const order = await createRazorpayOrder(token);

      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "QuickBite",
        description: "QuickBite Food Order",
        order_id: order.id,

        prefill: {
          name: addressData.name.trim(),
          email: getSavedUser()?.email || "",
          contact: addressData.contact.trim(),
        },

        notes: {
          address: `${addressData.building}, ${addressData.address}, ${addressData.location}`,
          addressType: addressData.addressType,
          paymentMethod: getPaymentName(),
        },

        theme: {
          color: "#ff5a1f",
        },

        handler: async (paymentResponse) => {
          try {
            // Verify the Razorpay signature on the backend first.
            const verification = await verifyPayment(paymentResponse, token);

            // Save the order only after payment verification succeeds with verified payment method
            const createdOrder = await createQuickBiteOrder(
              paymentResponse,
              token,
              verification?.paymentMethod
            );

            setCompletedOrder(createdOrder);
            setPaymentSuccessPopup({
              show: true,
              order: createdOrder,
              orderId:
                createdOrder.orderNumber || createdOrder._id || "Created",
              paymentId:
                paymentResponse.razorpay_payment_id || `PAY_${Date.now()}`,
              amount: grandTotal,
              paymentMethod: verification?.paymentMethod || getPaymentName(),
            });
            clearCart();
          } catch (error) {
            console.error("Payment/order error:", error);

            alert(
              error.message ||
              `Unable to save your order. Keep your payment ID: ${paymentResponse.razorpay_payment_id}`
            );
          } finally {
            setIsPaying(false);
          }
        },

        modal: {
          ondismiss: () => {
            setIsPaying(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (event) => {
        console.error("Razorpay payment failed:", event.error);

        alert(
          event.error?.description || "Payment failed. Please try again."
        );

        setIsPaying(false);
      });

      razorpay.open();
    } catch (error) {
      console.error("Checkout error:", error);
      alert(error.message || "Unable to start checkout.");
      setIsPaying(false);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (isPaying) return;

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty.");
      navigate("/restaurants");
      return;
    }

    if (!validateCheckout()) return;

    await openRazorpayCheckout();
  };

  const PaymentOption = ({ value, icon, title, description }) => (
    <label
      className={`payment-option ${selectedPayment === value ? "selected" : ""
        }`}
    >
      <input
        type="radio"
        name="payment"
        value={value}
        checked={selectedPayment === value}
        onChange={(e) => handlePaymentChange(e.target.value)}
      />

      <div className="payment-option-icon">{icon}</div>

      <div className="payment-option-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <span className="payment-arrow">â€º</span>
    </label>
  );

  if (!completedOrder && !paymentSuccessPopup.show && (!cartItems || cartItems.length === 0)) {
    return (
      <div className="checkout-empty">
        <div className="checkout-empty-card">
          <div className="checkout-empty-icon">ðŸ›’</div>
          <h1>Your Cart is Empty</h1>
          <p>
            Add some delicious food to your cart before proceeding to
            checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate("/restaurants")}
          >
            Browse Restaurants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <div className="checkout-header-content">
          <button
            type="button"
            className="checkout-back-button"
            onClick={() => navigate("/cart")}
          >
            â† Back to Cart
          </button>

          <div>
            <span>AI FOOD DELIVERY</span>
            <h1>Secure Checkout</h1>
            <p>
              Complete your delivery details and choose your preferred
              payment method.
            </p>
          </div>

          <div className="checkout-security">ðŸ”’ Secure Checkout</div>
        </div>
      </div>

      <form className="checkout-container" onSubmit={handlePlaceOrder}>
        <div className="checkout-main">
          <section className="checkout-card">
            <div className="checkout-card-heading">
              <div className="heading-number">1</div>
              <div>
                <span>DELIVERY DETAILS</span>
                <h2>Where should we deliver?</h2>
                <p>Enter the address where you want your order delivered.</p>
              </div>
            </div>





            <div className="checkout-form-grid">
              <div className="checkout-field full-width">
                <label>Building / House / Flat / Floor No*</label>
                <input
                  required
                  type="text"
                  name="building"
                  value={addressData.building}
                  onChange={handleAddressChange}
                  placeholder="e.g. Flat 204, ABC Apartment"
                />
              </div>

              <div className="checkout-field full-width">
                <label>Address*</label>
                <textarea
                  required
                  name="address"
                  value={addressData.address}
                  onChange={handleAddressChange}
                  placeholder="Enter street, area, landmark..."
                  rows="4"
                />
              </div>

              <div className="checkout-field full-width">
                <label>Save this address as</label>

                <div className="address-type-options">
                  {["Home", "Office", "Other"].map((type) => (
                    <label
                      key={type}
                      className={`address-type ${addressData.addressType === type ? "selected" : ""
                        }`}
                    >
                      <input
                        type="radio"
                        name="addressType"
                        value={type}
                        checked={addressData.addressType === type}
                        onChange={handleAddressChange}
                      />
                      <span>
                        {type === "Home"
                          ? "ðŸ "
                          : type === "Office"
                            ? "ðŸ¢"
                            : "ðŸ“"}
                      </span>
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              <div className="checkout-field">
                <label>Your Name*</label>
                <input
                  required
                  type="text"
                  name="name"
                  value={addressData.name}
                  onChange={handleAddressChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="checkout-field">
                <label>Your Contact Number*</label>
                <input
                  required
                  type="tel"
                  name="contact"
                  value={addressData.contact}
                  onChange={handleAddressChange}
                  maxLength={10}
                  inputMode="numeric"
                  placeholder="10-digit mobile number"
                />
              </div>

              <label className="someone-else-option">
                <input
                  type="checkbox"
                  name="orderForSomeoneElse"
                  checked={addressData.orderForSomeoneElse}
                  onChange={handleAddressChange}
                />
                <span>Order for Someone else</span>
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <div className="checkout-card-heading">
              <div className="heading-number">2</div>
              <div>
                <span>SECURE PAYMENT</span>
                <h2>Choose Payment Method</h2>
                <p>Select your preferred payment option.</p>
              </div>
              <div className="payment-secure-badge">ðŸ”’ Secure</div>
            </div>

            <div className="payment-methods">
              <PaymentOption
                value="upi"
                icon="ðŸ“±"
                title="UPI"
                description="Google Pay, PhonePe, Paytm or any UPI app"
              />

              <PaymentOption
                value="qr"
                icon="â–£"
                title="QR Code"
                description="Separate QR payment integration required"
              />

              <PaymentOption
                value="credit-card"
                icon="ðŸ’³"
                title="Credit Card"
                description="Visa, Mastercard, RuPay and other cards"
              />

              <PaymentOption
                value="debit-card"
                icon="ðŸ’³"
                title="Debit Card"
                description="Pay using your debit card"
              />

              <PaymentOption
                value="netbanking"
                icon="ðŸ¦"
                title="Net Banking"
                description="Pay from your bank account"
              />

              {selectedPayment === "netbanking" && (
                <div className="bank-options">
                  {[
                    "HDFC Bank",
                    "State Bank of India",
                    "ICICI Bank",
                  ].map((bank) => (
                    <button
                      key={bank}
                      type="button"
                      className={`bank-card ${selectedBank === bank ? "selected" : ""
                        }`}
                      onClick={() => setSelectedBank(bank)}
                    >
                      <span className="bank-logo">
                        {bank === "HDFC Bank"
                          ? "H"
                          : bank === "State Bank of India"
                            ? "S"
                            : "I"}
                      </span>
                      <span>{bank}</span>
                    </button>
                  ))}
                </div>
              )}

              <PaymentOption
                value="wallet"
                icon="ðŸ‘›"
                title="Wallet"
                description="Pay using your preferred digital wallet"
              />

              <PaymentOption
                value="add-card"
                icon="ï¼‹"
                title="Add New Card"
                description="Pay using a new card"
              />

              <PaymentOption
                value="gift-card"
                icon="ðŸŽ"
                title="Gift Card / E-Voucher"
                description="Gift card redemption is not integrated yet"
              />

              {selectedPayment === "gift-card" && (
                <div className="payment-details-box">
                  <h3>Redeem Gift Card / E-Voucher</h3>

                  <div className="checkout-field">
                    <label>Gift Card / Voucher Code</label>
                    <input
                      type="text"
                      value={giftCard.code}
                      onChange={(e) =>
                        setGiftCard((previous) => ({
                          ...previous,
                          code: e.target.value,
                        }))
                      }
                      placeholder="Enter voucher code"
                    />
                  </div>

                  <div className="checkout-field">
                    <label>PIN</label>
                    <input
                      type="password"
                      value={giftCard.pin}
                      onChange={(e) =>
                        setGiftCard((previous) => ({
                          ...previous,
                          pin: e.target.value,
                        }))
                      }
                      placeholder="Enter PIN"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        <aside className="checkout-sidebar">
          <div className="checkout-summary-card">
            <div className="summary-heading">
              <span>YOUR ORDER</span>
              <h2>Order Summary</h2>
              <p>
                {cartItems.length} item{cartItems.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="summary-items">
              {cartItems.map((item, index) => (
                <div
                  className="summary-item"
                  key={item.id || item._id || index}
                >
                  <div className="summary-item-image">
                    <img
                      src={getFoodImage(
                        item.name || item.title,
                        item.image || item.img
                      )}
                      alt={item.name || item.title || "Food item"}
                    />
                  </div>

                  <div className="summary-item-info">
                    <h4>{item.name || item.title || "Food Item"}</h4>
                    <span>Qty: {Number(item.quantity || 1)}</span>
                  </div>

                  <strong>
                    â‚¹
                    {(
                      Number(item.price || 0) *
                      Number(item.quantity || 1)
                    ).toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="summary-calculation">
              <div>
                <span>Item Total</span>
                <strong>â‚¹{Number(subtotal || 0).toFixed(2)}</strong>
              </div>

              <div>
                <span>Delivery Fee</span>
                <strong>
                  {Number(deliveryFee || 0) === 0
                    ? "FREE"
                    : `â‚¹${Number(deliveryFee).toFixed(2)}`}
                </strong>
              </div>

              <div>
                <span>Taxes & Charges</span>
                <strong>â‚¹{taxes.toFixed(2)}</strong>
              </div>

              <div className="summary-total">
                <span>To Pay</span>
                <strong>â‚¹{grandTotal.toFixed(2)}</strong>
              </div>
            </div>

            <div className="selected-payment-info">
              <span>Payment Method</span>
              <strong>{getPaymentName()}</strong>
            </div>

            <div className="secure-checkout-note">
              <span>ðŸ”’</span>
              <div>
                <strong>Safe & Secure Payment</strong>
                <p>Your payment is processed through Razorpay checkout.</p>
              </div>
            </div>

            <button
              type="submit"
              className="place-order-button"
              disabled={isPaying}
            >
              <span>{isPaying ? "â³" : "ðŸ”’"}</span>
              {isPaying
                ? "Processing..."
                : `Pay â‚¹${grandTotal.toFixed(2)}`}
            </button>
          </div>
        </aside>
      </form>

      {/* =========================================
          PAYMENT SUCCESSFUL POPUP MODAL (CENTERED)
      ========================================= */}
      {paymentSuccessPopup.show && (
        <div
          className="payment-success-overlay"
          onClick={handleCloseSuccessPopup}
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-success-title"
        >
          <div
            className="payment-success-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="payment-success-close"
              onClick={handleCloseSuccessPopup}
              aria-label="Close dialog"
            >
              <FaTimes />
            </button>

            {/* ANIMATED SUCCESS ICON */}
            <div className="payment-success-icon-wrap">
              <FaCheckCircle />
            </div>

            <span className="payment-success-eyebrow">
              QUICKBITE ORDER CONFIRMED
            </span>

            <h2 id="payment-success-title">Order Placed Successfully!</h2>

            <div className="payment-status-badge">
              <FaCheckCircle />
              Payment Successful
            </div>

            <p className="payment-success-desc">
              Thank you for your order! Your payment has been received and verified
              successfully. Your delicious food is now being freshly prepared.
            </p>

            {/* SUMMARY CARD */}
            <div className="payment-success-summary-box">
              <div className="payment-summary-row">
                <span>Order ID</span>
                <strong className="summary-highlight">
                  {paymentSuccessPopup.orderId}
                </strong>
              </div>

              <div className="payment-summary-row">
                <span>Total Amount Paid</span>
                <strong className="summary-price">
                  â‚¹
                  {Number(paymentSuccessPopup.amount || 0).toLocaleString(
                    "en-IN",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )}
                </strong>
              </div>

              <div className="payment-summary-row">
                <span>Payment Reference</span>
                <span className="summary-payment-id">
                  {paymentSuccessPopup.paymentId}
                </span>
              </div>

              {/* <div className="payment-summary-row">
                <span>Payment Method</span>
                <strong>{paymentSuccessPopup.paymentMethod}</strong>
              </div> */}
            </div>

            {/* ACTION BUTTONS */}
            <div className="payment-success-btn-group">
              <button
                type="button"
                className="payment-success-primary-btn"
                onClick={() => handleCloseSuccessPopup("orders")}
              >
                <span>View All Orders</span>
                <FaArrowRight />
              </button>

              <button
                type="button"
                className="payment-success-secondary-btn"
                onClick={() => handleCloseSuccessPopup("restaurants")}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
