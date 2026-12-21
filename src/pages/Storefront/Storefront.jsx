
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

import { useSelector } from "react-redux";

import ProductCard from "../../components/ProductCard/ProductCard";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/cartUtils";

import "./Storefront.css";

const Storefront = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(4000);

  const wishlist = useSelector(
    state => state.cart.wishlist || []
  );

  const shownProducts = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesPrice = product.price <= maxPrice;

      const matchesSearch =
        `${product.title} ${product.brand}`
          .toLowerCase()
          .includes(query.toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "discount") {
      result.sort((a, b) => {
        const discountA = ((a.mrp - a.price) / a.mrp) * 100;
        const discountB = ((b.mrp - b.price) / b.mrp) * 100;

        return discountB - discountA;
      });
    }

    if (sort === "wishlist") {
      result = result.filter(product =>
        wishlist.includes(product.id)
      );
    }

    return result;
  }, [query, category, maxPrice, sort, wishlist]);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setMaxPrice(4000);
    setSort("featured");
  };

  return (
    <div className="storefront">

      <section className="catalog">

        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h1>Shop the collection</h1>
            <p>Discover products picked for your everyday style.</p>
          </div>

          <span className="result-count">
            {shownProducts.length} products
          </span>
        </div>

        <div className="toolbar">

          <label className="search-box">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search products or brands"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </label>

          <label className="select-control">
            <SlidersHorizontal size={16} />

            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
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
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
              <option value="wishlist">Wishlist</option>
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
              onChange={e => setMaxPrice(Number(e.target.value))}
            />
          </label>

        </div>

        {shownProducts.length > 0 ? (
          <div className="product-grid">
            {shownProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>

            <p>Try changing your search or filters.</p>

            <button
              className="dark-btn"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

    </div>
  );
};

export default Storefront;
