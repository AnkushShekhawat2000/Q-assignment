import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PriceSummary from "../components/PriceSummary";
import {
  incrementItem,
  decrementItem,
  removeItem,
  restoreItem,
  removeCoupon,
} from "../features/cart/cartSlice";
import { calculateCart, formatPrice } from "../utils/cartUtils";

export default function BagPage() {
  const items = useSelector(state => state.cart.items);
  const coupon = useSelector(state => state.cart.coupon);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [removed, setRemoved] = useState(null);
  const totals = calculateCart(items, coupon);

  const handleRemove = item => {
    setRemoved(item);
    dispatch(removeItem({
      id: item.id,
      variant: item.variant,
    }));
  };

  const undoRemove = () => {
    if (!removed) {
      return;
    }

    dispatch(restoreItem(removed));
    setRemoved(null);
  };

  return (
    <main className="content-page">
      <div className="page-title">
        <span className="eyebrow">ALMOST YOURS</span>
        <h1>
          Your bag <small>({totals.totalItems} items)</small>
        </h1>
      </div>

      {!items.length ? (
        <div className="empty-state">
          <h2>Your bag is taking a little break.</h2>
          <p>Add something you love to get started.</p>
          <button className="dark-btn" onClick={() => navigate("/")}>
            Explore products
          </button>
        </div>
      ) : (
        <div className="two-column">
          <section className="panel">
            <div className="delivery-banner">
              {totals.remainingForFreeDelivery > 0
                ? `Add ${formatPrice(totals.remainingForFreeDelivery)} more for free delivery.`
                : "Lovely! Your delivery is on us."}
            </div>

            {items.map(item => (
              <div
                className="bag-item"
                key={`${item.id}-${item.variant}`}
              >
                <img src={item.image} alt={item.title} />

                <div className="bag-item-info">
                  <span className="product-brand">{item.brand}</span>
                  <h3>{item.title}</h3>
                  <p>Variant: {item.variant}</p>

                  <div className="price-line">
                    <b>{formatPrice(item.price)}</b>
                    <del>{formatPrice(item.mrp)}</del>
                  </div>

                  <div className="item-controls">
                    <div className="quantity">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() =>
                          dispatch(decrementItem({
                            id: item.id,
                            variant: item.variant,
                          }))
                        }
                      >
                        -
                      </button>

                      <b>{item.quantity}</b>

                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          dispatch(incrementItem({
                            id: item.id,
                            variant: item.variant,
                          }))
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="text-btn"
                      onClick={() => handleRemove(item)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {removed && (
              <div className="undo-banner">
                <span>{removed.title} removed.</span>
                <button onClick={undoRemove}>Undo</button>
              </div>
            )}

            <button
              className="outline-btn"
              onClick={() => navigate("/coupons")}
            >
              Apply coupon / View offers
            </button>

            {coupon && (
              <div className="applied-coupon">
                <span>{coupon.code} applied</span>
                <button
                  className="text-btn"
                  onClick={() => dispatch(removeCoupon())}
                >
                  Remove coupon
                </button>
              </div>
            )}
          </section>

          <aside>
            <PriceSummary totals={totals} />
            <button
              className="dark-btn full-btn"
              onClick={() => navigate("/checkout")}
            >
              Continue to checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  );
}
