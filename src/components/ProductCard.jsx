import { Heart, Star, Plus } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, toggleWishlist } from "../features/cart/cartSlice";
import { discountPercent } from "../data/products";
import { formatPrice } from "../utils/cartUtils";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.cart.wishlist);
  const liked = wishlist.includes(product.id);
  const [variant, setVariant] = useState(product.variants[0]);

  const add = () => dispatch(addToCart({
    id: product.id, brand: product.brand, title: product.title,
    price: product.price, mrp: product.mrp, image: product.image,
    variant, category: product.category,
  }));

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="discount-pill">{discountPercent(product)}% OFF</span>
        <button className={`wish-btn ${liked ? "liked" : ""}`} onClick={() => dispatch(toggleWishlist(product.id))} aria-label="Toggle wishlist">
          <Heart size={18} fill={liked ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="product-info">
        <div className="product-brand">{product.brand}</div>
        <h3>{product.title}</h3>
        <div className="rating"><Star size={14} fill="currentColor" /> {product.rating} <span>· {product.category}</span></div>
        <div className="price-line">
          <strong>{formatPrice(product.price)}</strong>
          <del>{formatPrice(product.mrp)}</del>
        </div>
        <div className="card-actions">
          <select value={variant} onChange={e => setVariant(e.target.value)} aria-label="Choose size">
            {product.variants.map(value => <option key={value}>{value}</option>)}
          </select>
          <button className="add-btn" onClick={add}><Plus size={16} /> Add</button>
        </div>
      </div>
    </article>
  );
}
