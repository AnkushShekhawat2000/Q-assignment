import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import PriceSummary from "../components/PriceSummary";
import { clearCart } from "../features/cart/cartSlice";
import { calculateCart, formatPrice } from "../utils/cartUtils";

export default function CheckoutPage() {
  const items = useSelector(state => state.cart.items);
  const coupon = useSelector(state => state.cart.coupon);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    pincode: "",
    city: "",
    line: "",
  });
  const [method, setMethod] = useState("UPI");
  const [upiApp, setUpiApp] = useState("Google Pay");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });
  const [bank, setBank] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const totals = calculateCart(items, coupon);

  if (!items.length) {
    return (
      <main className="content-page empty-state">
        <h2>Your bag is empty</h2>
        <button className="dark-btn" onClick={() => navigate("/")}>
          Shop now
        </button>
      </main>
    );
  }

  const validAddress =
    address.name.trim().length > 1 &&
    /^[6-9]\d{9}$/.test(address.phone) &&
    /^\d{6}$/.test(address.pincode) &&
    address.city.trim().length > 1 &&
    address.line.trim().length > 3;

  const validExpiry = value => {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(value)) {
      return false;
    }

    const [month, year] = value.split("/").map(Number);
    return new Date(2000 + year, month) > new Date();
  };

  const validPayment =
    method === "UPI"
      ? upiApp !== "Other UPI" ||
        /^[\w.-]+@[\w.-]+$/.test(upiId)
      : method === "Card"
        ? /^\d{16}$/.test(card.number.replace(/\s/g, "")) &&
          validExpiry(card.expiry) &&
          /^\d{3,4}$/.test(card.cvv) &&
          card.name.trim().length > 1
        : method === "Netbanking"
          ? Boolean(bank)
          : totals.finalAmount < 5000;

  const updateAddress = (field, value) => {
    setAddress(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateCard = (field, value) => {
    setCard(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  const pay = async () => {
    if (busy) {
      return;
    }

    if (!validAddress) {
      setError("Please enter valid delivery details.");
      return;
    }

    if (!validPayment) {
      setError("Please check your payment details.");
      return;
    }

    setBusy(true);
    setError("");

    await new Promise(resolve => setTimeout(resolve, 1200));

    if (
      method === "UPI" &&
      upiApp === "Other UPI" &&
      upiId.toLowerCase() === "fail@upi"
    ) {
      setBusy(false);
      setError("Payment failed. Your bag is safe. Please retry.");
      return;
    }

    const order = {
      orderId: "QK" + Date.now(),
      amount: totals.finalAmount,
      paymentMethod:
        method === "UPI" ? `${upiApp} UPI` : method,
      address,
      items: [...items],
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(
        Date.now() + 5 * 86400000
      ).toISOString(),
    };

    sessionStorage.setItem("quickeeeOrder", JSON.stringify(order));
    dispatch(clearCart());
    setBusy(false);
    navigate("/order-success");
  };

  return (
    <main className="content-page">
      <div className="page-title">
        <span className="eyebrow">ONE LAST THING</span>
        <h1>Checkout</h1>
      </div>

      <div className="two-column checkout-layout">
        <section className="panel">
          <h2>Delivery details</h2>

          <div className="form-grid">
            <label>
              Full name
              <input
                value={address.name}
                onChange={event => updateAddress("name", event.target.value)}
                placeholder="Your name"
              />
            </label>

            <label>
              Mobile number
              <input
                value={address.phone}
                maxLength={10}
                inputMode="numeric"
                onChange={event =>
                  updateAddress(
                    "phone",
                    event.target.value.replace(/\D/g, "").slice(0, 10)
                  )
                }
                placeholder="10-digit number"
              />
            </label>

            <label>
              Pincode
              <input
                value={address.pincode}
                maxLength={6}
                inputMode="numeric"
                onChange={event =>
                  updateAddress(
                    "pincode",
                    event.target.value.replace(/\D/g, "").slice(0, 6)
                  )
                }
                placeholder="6-digit pincode"
              />
            </label>

            <label>
              City
              <input
                value={address.city}
                onChange={event => updateAddress("city", event.target.value)}
                placeholder="City"
              />
            </label>

            <label className="wide-input">
              House no., street and area
              <input
                value={address.line}
                onChange={event => updateAddress("line", event.target.value)}
                placeholder="Enter full address"
              />
            </label>
          </div>

          <div className="divider-line" />
          <h2>Payment method</h2>

          <div className="payment-tabs">
            {["UPI", "Card", "Netbanking", "COD"].map(paymentMethod => (
              <button
                key={paymentMethod}
                type="button"
                className={method === paymentMethod ? "selected" : ""}
                onClick={() => {
                  setMethod(paymentMethod);
                  setError("");
                }}
              >
                {paymentMethod}
              </button>
            ))}
          </div>

          {method === "UPI" && (
            <div className="payment-fields">
              <label>
                Select UPI app
                <select
                  value={upiApp}
                  onChange={event => setUpiApp(event.target.value)}
                >
                  <option>Google Pay</option>
                  <option>PhonePe</option>
                  <option>Paytm</option>
                  <option>Other UPI</option>
                </select>
              </label>

              {upiApp === "Other UPI" && (
                <label>
                  UPI ID
                  <input
                    value={upiId}
                    onChange={event => setUpiId(event.target.value)}
                    placeholder="name@bank"
                  />
                </label>
              )}

              <small>Mock payment only. No money will be charged.</small>
            </div>
          )}

          {method === "Card" && (
            <div className="payment-fields">
              <label>
                Card number
                <input
                  value={card.number}
                  maxLength={19}
                  inputMode="numeric"
                  placeholder="1234 5678 9012 3456"
                  onChange={event =>
                    updateCard(
                      "number",
                      event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 16)
                        .replace(/(.{4})/g, "$1 ")
                        .trim()
                    )
                  }
                />
              </label>

              <div className="form-grid">
                <label>
                  Expiry MM/YY
                  <input
                    value={card.expiry}
                    maxLength={5}
                    placeholder="MM/YY"
                    onChange={event => {
                      let value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 4);

                      if (value.length > 2) {
                        value =
                          value.slice(0, 2) + "/" + value.slice(2);
                      }

                      updateCard("expiry", value);
                    }}
                  />
                </label>

                <label>
                  CVV
                  <input
                    type="password"
                    value={card.cvv}
                    maxLength={4}
                    inputMode="numeric"
                    placeholder="123"
                    onChange={event =>
                      updateCard(
                        "cvv",
                        event.target.value.replace(/\D/g, "")
                      )
                    }
                  />
                </label>
              </div>

              <label>
                Cardholder name
                <input
                  value={card.name}
                  onChange={event =>
                    updateCard("name", event.target.value)
                  }
                  placeholder="Name on card"
                />
              </label>

              <small>Demo only. Never enter real card information.</small>
            </div>
          )}

          {method === "Netbanking" && (
            <div className="payment-fields">
              <label>
                Select bank
                <select
                  value={bank}
                  onChange={event => setBank(event.target.value)}
                >
                  <option value="">Choose your bank</option>
                  {[
                    "SBI",
                    "HDFC Bank",
                    "ICICI Bank",
                    "Axis Bank",
                    "Kotak Mahindra Bank",
                    "Punjab National Bank",
                    "Bank of Baroda",
                  ].map(bankName => (
                    <option key={bankName}>{bankName}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {method === "COD" && (
            <div className="payment-fields">
              <p>
                {totals.finalAmount < 5000
                  ? "Pay when your order arrives."
                  : "COD is available only below ₹5,000."}
              </p>
            </div>
          )}

          {error && (
            <p className="error-text" role="alert">
              {error}
            </p>
          )}

          <button
            className="dark-btn full-btn pay-cta"
            disabled={busy || !validAddress || !validPayment}
            onClick={pay}
          >
            {busy
              ? "Processing payment..."
              : `Pay ${formatPrice(totals.finalAmount)}`}
          </button>

          <p className="secure-note">
            This is a simulated checkout. No real payment is processed.
          </p>
        </section>

        <aside>
          <PriceSummary totals={totals} />
        </aside>
      </div>
    </main>
  );
}
