import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { coupons } from "../data/coupons";
import { applyCoupon } from "../features/cart/cartSlice";
import { calculateCart, formatPrice } from "../utils/cartUtils";

export default function CouponsPage() {
  const items = useSelector(state => state.cart.items);
  const current = useSelector(state => state.cart.coupon);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const totals = calculateCart(items);

  const applyOffer = coupon => {
    if (!items.length) {
      setError("Add products to your bag first.");
      return;
    }

    if (new Date(coupon.expiry + "T23:59:59") < new Date()) {
      setError("This coupon has expired.");
      return;
    }

    if (totals.subtotal < coupon.minOrder) {
      const amountNeeded = coupon.minOrder - totals.subtotal;
      setError(
        `Add ${formatPrice(amountNeeded)} more to unlock this offer.`
      );
      return;
    }

    dispatch(applyCoupon(coupon));
    setError("");
    navigate("/bag");
  };

  const manualApply = () => {
    const enteredCode = code.trim().toLowerCase();
    const foundCoupon = coupons.find(
      coupon => coupon.code.toLowerCase() === enteredCode
    );

    if (!foundCoupon) {
      setError("Invalid coupon code. Please try again.");
      return;
    }

    applyOffer(foundCoupon);
  };

  const available = coupons.filter(coupon => {
    const hasNotExpired =
      new Date(coupon.expiry + "T23:59:59") >= new Date();
    const meetsMinimumOrder = totals.subtotal >= coupon.minOrder;
    return hasNotExpired && meetsMinimumOrder;
  });

  const unavailable = coupons.filter(
    coupon => !available.includes(coupon)
  );

  const CouponCard = ({ coupon, disabled }) => {
    const hasExpired =
      new Date(coupon.expiry + "T23:59:59") < new Date();
    const amountNeeded = coupon.minOrder - totals.subtotal;

    return (
      <article className="coupon-card">
        <div className="coupon-top">
          <span className="coupon-symbol">%</span>
          <b className="coupon-code">{coupon.code}</b>
        </div>

        <h3>{coupon.title}</h3>
        <p>{coupon.description}</p>
        <small>Minimum order: {formatPrice(coupon.minOrder)}</small>
        <small>Valid till: {coupon.expiry}</small>

        {disabled && (
          <small className="muted-warning">
            {hasExpired
              ? "This coupon has expired"
              : `Add ${formatPrice(amountNeeded)} more to unlock`}
          </small>
        )}

        <button
          className="outline-btn"
          disabled={disabled}
          onClick={() => applyOffer(coupon)}
        >
          {current?.code === coupon.code ? "Applied" : "Apply offer"}
        </button>
      </article>
    );
  };

  return (
    <main className="content-page narrow-page">
      <div className="page-title">
        <span className="eyebrow">A LITTLE EXTRA JOY</span>
        <h1>Offers for you</h1>
        <p>Pick a perk and make your bag even better.</p>
      </div>

      <div className="coupon-entry">
        <input
          value={code}
          onChange={event => setCode(event.target.value.toUpperCase())}
          placeholder="Enter coupon code"
        />
        <button className="dark-btn" onClick={manualApply}>
          Apply code
        </button>
      </div>

      {error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      <h2>Available offers</h2>
      <div className="coupon-grid">
        {available.map(coupon => (
          <CouponCard
            key={coupon.code}
            coupon={coupon}
            disabled={false}
          />
        ))}
      </div>

      <h2 className="unavailable-heading">Unavailable offers</h2>
      <div className="coupon-grid">
        {unavailable.map(coupon => (
          <CouponCard
            key={coupon.code}
            coupon={coupon}
            disabled
          />
        ))}
      </div>
    </main>
  );
}
