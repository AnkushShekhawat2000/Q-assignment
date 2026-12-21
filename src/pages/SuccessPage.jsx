import { useNavigate } from "react-router-dom";
import { formatPrice } from "../utils/cartUtils";

export default function SuccessPage() {
  const navigate = useNavigate();
  let order = null;
  
  try {
     order = JSON.parse(sessionStorage.getItem("quickeeeOrder") || "null");
   } catch {}
 
  if (!order) return <main className="content-page empty-state"><h2>No recent order found</h2><button className="dark-btn" onClick={() => navigate("/")}>Continue shopping</button></main>;
  
  const date = value => new Date(value).toLocaleString("en-IN", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
 
 return (
  <main className="content-page success-page">
    <div className="success-mark">✓</div><span className="eyebrow">THAT'S A WRAP</span><h1>Order confirmed.</h1>
    <p className="success-intro">Thanks for choosing Quickeee. Your good finds are on their way.</p>
    <div className="success-order-id">ORDER ID <b>{order.orderId}</b></div>
    <div className="success-summary">
      <div><small>Amount paid</small><b>{formatPrice(order.amount)}</b></div><div><small>Payment method</small><b>{order.paymentMethod}</b></div>
      <div><small>Order date</small><b>{date(order.createdAt)}</b></div><div><small>Estimated delivery</small><b>{new Date(order.estimatedDelivery).toLocaleDateString("en-IN")}</b></div>
    </div>
    <section className="panel success-address"><h3>Delivering to</h3><b>{order.address.name}</b><p>{order.address.line}, {order.address.city} - {order.address.pincode}</p><p>{order.address.phone}</p></section>
    <section className="panel success-items"><h3>Your items</h3>{order.items.map(item => <div className="bag-item" key={`${item.id}-${item.variant}`}><img src={item.image} alt={item.title} /><div className="bag-item-info"><b>{item.title}</b><p>Variant: {item.variant} · Qty: {item.quantity}</p><b>{formatPrice(item.price * item.quantity)}</b></div></div>)}</section>
    <button className="dark-btn full-btn" onClick={() => { sessionStorage.removeItem("quickeeeOrder"); navigate("/"); }}>Continue shopping</button>
  </main>
 )
}
