import { formatPrice } from "../utils/cartUtils";

export default function PriceSummary({ totals }) {
  return (
    <div className="summary-card">
      <span className="eyebrow">YOUR TOTAL</span>
      <h2>Price details</h2>
      <div className="summary-row"><span>Total MRP</span><b>{formatPrice(totals.totalMRP)}</b></div>
      <div className="summary-row"><span>Product discount</span><b className="green">-{formatPrice(totals.productDiscount)}</b></div>
      <div className="summary-row"><span>Coupon discount</span><b className="green">-{formatPrice(totals.couponDiscount)}</b></div>
      <div className="summary-row"><span>Delivery fee</span><b>{totals.deliveryFee ? formatPrice(totals.deliveryFee) : "FREE"}</b></div>
      <div className="summary-total"><b>Payable amount</b><strong>{formatPrice(totals.finalAmount)}</strong></div>
      <p className="saving-message">You're saving {formatPrice(totals.productDiscount + totals.couponDiscount)}</p>
    </div>
  );
}
