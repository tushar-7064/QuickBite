import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaShoppingBag,
  FaShieldAlt,
  FaTruck,
  FaTag,
  FaArrowRight,
} from "react-icons/fa";

import CartItem from "../../components/CartItem/CartItem";
import { useCartContext } from "../../context/CartContext";

import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    total,
    clearCart,
  } = useCartContext();

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    navigate("/checkout");
  };

  return (
    <div className="cart-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="cart-page-header">

        <div className="cart-header-container">

          <div>
            <span className="cart-eyebrow">
              YOUR ORDER
            </span>

            <h1>
              Shopping Cart
            </h1>

            <p>
              Review your delicious selections before checkout.
            </p>
          </div>

          <div className="cart-header-icon">
            <FaShoppingBag />
          </div>

        </div>

      </div>

      {/* =====================================================
          MAIN
      ===================================================== */}

      <div className="cart-container">

        {cartItems.length === 0 ? (

          /* =================================================
             EMPTY CART
          ================================================= */

          <div className="empty-cart">

            <div className="empty-cart-icon">
              <FaShoppingBag />
            </div>

            <h2>
              Your cart is empty
            </h2>

            <p>
              Looks like you haven't added anything delicious yet.
            </p>

            <Link
              to="/restaurants"
              className="browse-food-button"
            >
              Explore Restaurants
              <FaArrowRight />
            </Link>

          </div>

        ) : (

          <>

            {/* =================================================
                LEFT SIDE
            ================================================= */}

            <div className="cart-left">

              <div className="cart-section-heading">

                <div>
                  <h2>
                    Your Items
                  </h2>

                  <p>
                    {cartItems.length}{" "}
                    {cartItems.length === 1 ? "item" : "items"} in your cart
                  </p>
                </div>

                <button
                  className="clear-cart-button"
                  onClick={clearCart}
                >
                  Clear Cart
                </button>

              </div>

              <div className="cart-items-list">

                {cartItems.map((item) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                    onRemove={removeFromCart}
                  />
                ))}

              </div>

              <Link
                to="/restaurants"
                className="continue-shopping"
              >
                <FaArrowLeft />
                Continue Shopping
              </Link>

            </div>


            {/* =================================================
                RIGHT SIDE - SUMMARY
            ================================================= */}

            <aside className="cart-summary">

              <div className="summary-top">

                <span>
                  ORDER SUMMARY
                </span>

                <h2>
                  Checkout Details
                </h2>

              </div>


              {/* Price Details */}

              <div className="price-details">

                <div className="price-row">
                  <span>
                    Subtotal
                  </span>

                  <strong>
                    ₹{subtotal.toFixed(2)}
                  </strong>
                </div>

                <div className="price-row">
                  <span>
                    Delivery Fee
                  </span>

                  <strong>
                    {deliveryFee === 0
                      ? "FREE"
                      : `₹${deliveryFee.toFixed(2)}`
                    }
                  </strong>
                </div>

                <div className="price-row">
                  <span>
                    Taxes & Charges
                  </span>

                  <strong>
                    Included
                  </strong>
                </div>

              </div>


              {/* Coupon */}

              <div className="coupon-box">

                <div className="coupon-icon">
                  <FaTag />
                </div>

                <div className="coupon-content">

                  <strong>
                    Have a coupon?
                  </strong>

                  <span>
                    Apply it at checkout
                  </span>

                </div>

                <button>
                  Apply
                </button>

              </div>


              {/* Total */}

              <div className="summary-total">

                <div>
                  <span>
                    Total Amount
                  </span>

                  <small>
                    Inclusive of all charges
                  </small>
                </div>

                <strong>
                  ₹{total.toFixed(2)}
                </strong>

              </div>


              {/* Checkout */}

              <button
                className="checkout-button"
                onClick={handleCheckout}
              >
                Proceed to Checkout
                <FaArrowRight />
              </button>


              {/* Benefits */}

              <div className="checkout-benefits">

                <div>
                  <FaShieldAlt />

                  <span>
                    Secure Payment
                  </span>
                </div>

                <div>
                  <FaTruck />

                  <span>
                    Fast Delivery
                  </span>
                </div>

              </div>

            </aside>

          </>

        )}

      </div>

    </div>
  );
};

export default Cart;