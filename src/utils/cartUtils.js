
export const formatPrice = amount => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

export const calculateCart = (items = [], coupon = null) => {
  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalMRP = items.reduce(
    (sum, item) => sum + item.mrp * item.quantity,
    0
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const productDiscount = totalMRP - subtotal;

  let couponDiscount = 0;

  if (coupon && subtotal >= coupon.minOrder) {
    if (coupon.type === "flat") {
      couponDiscount = coupon.discount;
    }

    if (coupon.type === "percentage") {
      couponDiscount = Math.min(
        subtotal * coupon.discount / 100,
        coupon.maxDiscount
      );
    }
  }

  couponDiscount = Math.min(couponDiscount, subtotal);

  const deliveryFee = subtotal >= 999 ? 0 : 49;

  const finalAmount = Math.max(
    0,
    subtotal - couponDiscount + deliveryFee
  );

  const remainingForFreeDelivery = Math.max(
    0,
    999 - subtotal
  );

  return {
    totalItems,
    totalMRP,
    subtotal,
    totalPrice: subtotal,
    productDiscount,
    couponDiscount,
    deliveryFee,
    finalAmount,
    remainingForFreeDelivery,
    amountRemainingForFreeDelivery: remainingForFreeDelivery,
  };
};
