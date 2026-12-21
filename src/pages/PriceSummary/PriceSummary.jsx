
import { formatPrice } from "../../utils/cartUtils";

const PriceSummary = ({ totals }) => {
  return (
    <div className="summary-card">

      <span className="eyebrow">YOUR TOTAL</span>

      <h2>Price Details</h2>

      <div className="summary-row">
        <span>Total MRP</span>
        <b>{formatPrice(totals.totalMRP)}</b>
      </div>

      <div className="summary-row">
        <span>Product Discount</span>
        <b className="green">
          -{formatPrice(totals.productDiscount)}
        </b>
      </div>

      <div className="summary-row">
        <span>Coupon Discount</span>
        <b className="green">
          -{formatPrice(totals.couponDiscount)}
        </b>
      </div>

      <div className="summary-row">
        <span>Delivery Fee</span>
        <b>
          {totals.deliveryFee === 0
            ? "FREE"
            : formatPrice(totals.deliveryFee)}
        </b>
      </div>

      <div className="summary-total">
        <span>Payable Amount</span>
        <strong>{formatPrice(totals.finalAmount)}</strong>
      </div>

    </div>
  );
};

export default PriceSummary;

