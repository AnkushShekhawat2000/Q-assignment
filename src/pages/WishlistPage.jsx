import { useSelector } from "react-redux";
import WishList from "../components/WishList";

export default function WishlistPage() {
  const wishlist = useSelector(state => state.cart.wishlist);

  return (
    <main className="content-page">
      <div className="page-title">
        <span className="eyebrow">YOUR FAVOURITES</span>
        <h1>Wishlist <small>({wishlist.length} items)</small></h1>
        <p>All the good finds you saved for later.</p>
      </div>
      <WishList />
    </main>
  );
}
