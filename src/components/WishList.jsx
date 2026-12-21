import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";
import { toggleWishlist } from "../features/cart/cartSlice";

export default function WishList() {
  const wishlist = useSelector(state => state.cart.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishListedProducts = products.filter(product =>
    wishlist.includes(product.id)
  );

  if (!wishListedProducts.length) {
    return (
      <div className="empty-state">
        <h2>No items in wishlist</h2>
        <p>Tap the heart on a product to save it here.</p>
        <button className="dark-btn" onClick={() => navigate("/")}>
          Explore products
        </button>
      </div>
    );
  }

  return (
    <div className="wishlist-list">
      {wishListedProducts.map(product => (
        <article className="wishlist-item" key={product.id}>
          <img src={product.image} alt={product.title} />
          <div className="wishlist-item-info">
            <span className="product-brand">{product.brand}</span>
            <h3>{product.title}</h3>
          </div>
          <button
            className="wish-btn wishlist-remove"
            aria-label={`Remove ${product.title} from wishlist`}
            onClick={() => dispatch(toggleWishlist(product.id))}
          >
            <Heart size={18} fill="currentColor" />
          </button>
        </article>
      ))}
    </div>
  );
}
