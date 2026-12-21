import { Heart, ShoppingBag, Tag } from "lucide-react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

export default function Header() {
  const items = useSelector(state => state.cart.items);
  const wishlist = useSelector(state => state.cart.wishlist);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const navigate = useNavigate();

  return (
    <header className="site-header">
      <button className="brand" onClick={() => navigate("/")}>quickeee<span>.</span></button>
      <nav className="main-nav">
        <NavLink to="/" end>Discover</NavLink>
        <NavLink to="/wishlist"><Heart size={16} /> Wishlist <span className="nav-count">{wishlist.length}</span></NavLink>
        <NavLink to="/coupons"><Tag size={16} /> Offers</NavLink>
      </nav>
      <button className="bag-link" onClick={() => navigate("/bag")} aria-label={`Bag with ${count} items`}>
        <ShoppingBag size={19} /> <span>Bag</span>
        <b className="bag-badge">{count}</b>
      </button>
    </header>
  );
}
