
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Storefront from "./pages/Storefront";
import BagPage from "./pages/BagPage";
import CouponsPage from "./pages/CouponsPage";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";
import WishlistPage from "./pages/WishlistPage";

function App() {
  return (
    <div className="app-layout">
      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Storefront />} />

          <Route path="/bag" element={<BagPage />} />

          <Route path="/coupons" element={<CouponsPage />} />

          <Route path="/wishlist" element={<WishlistPage />} />

          <Route path="/checkout" element={<CheckoutPage />} />

          <Route path="/order-success" element={<SuccessPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
