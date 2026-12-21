import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { formatPrice } from "../utils/cartUtils";

export default function Storefront() {
  const wishlist = useSelector(state => state.cart.wishlist);
  const [searchParams, setSearchParams] = useSearchParams();

  const wishlistOnly = searchParams.get("wishlist") === "true";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(4000);

  const shown = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory =
        category === "All" || product.category === category;
      const matchesPrice = product.price <= maxPrice;
      const matchesSearch =
        `${product.title} ${product.brand}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const matchesWishlist =
        !wishlistOnly || wishlist.includes(product.id);

      return matchesCategory &&
        matchesPrice &&
        matchesSearch &&
        matchesWishlist;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "discount") {
      result.sort((a, b) => {
        const discountA = (a.mrp - a.price) / a.mrp;
        const discountB = (b.mrp - b.price) / b.mrp;
        return discountB - discountA;
      });
    }

    return result;
  }, [query, category, sort, maxPrice, wishlist, wishlistOnly]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("featured");
    setMaxPrice(4000);
    setSearchParams({});
  };

  return (
    <div className="storefront">
      <section className="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">{wishlistOnly ? "YOUR FAVOURITES" : "CURATED FOR YOU"}</span>
            <h1>{wishlistOnly ? "Your Wishlist" : "Shop the collection"}</h1>
            <p>Thoughtful picks for your everyday, without the full-price feeling.</p>
          </div>
          <span className="result-count">{shown.length} products</span>
        </div>

        <div className="toolbar">
          <label className="search-box">
            <Search size={18} />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search products or brands"
            />
          </label>

          <label className="select-control">
            <SlidersHorizontal size={16} />
            <select
              value={category}
              onChange={event => setCategory(event.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Clothing">Clothing</option>
              <option value="Footwear">Footwear</option>
              <option value="Accessories">Accessories</option>
            </select>
          </label>

          <label className="select-control">
            <ArrowUpDown size={16} />
            <select
              value={sort}
              onChange={event => setSort(event.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </label>

          <label className="price-filter">
            <span>Up to {formatPrice(maxPrice)}</span>
            <input
              type="range"
              min="500"
              max="4000"
              step="100"
              value={maxPrice}
              onChange={event => setMaxPrice(Number(event.target.value))}
            />
          </label>
        </div>

        {shown.length ? (
          <div className="product-grid">
            {shown.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try changing your search or filters.</p>
            <button className="dark-btn" onClick={clearFilters}>
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
