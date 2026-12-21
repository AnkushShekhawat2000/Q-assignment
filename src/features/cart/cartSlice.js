import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  coupon: null,
  wishlist: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find(
        item => item.id === product.id && item.variant === product.variant
      );
      if (existing) existing.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },
    incrementItem(state, action) {
      const item = state.items.find(
        item => item.id === action.payload.id && item.variant === action.payload.variant
      );
      if (item) item.quantity += 1;
    },
    decrementItem(state, action) {
      const item = state.items.find(
        item => item.id === action.payload.id && item.variant === action.payload.variant
      );
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter(
            current => !(current.id === action.payload.id && current.variant === action.payload.variant)
          );
        }
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter(
        item => !(item.id === action.payload.id && item.variant === action.payload.variant)
      );
    },
    restoreItem(state, action) {
      const item = action.payload;
      const existing = state.items.find(
        current => current.id === item.id && current.variant === item.variant
      );
      if (existing) existing.quantity = item.quantity;
      else state.items.push(item);
    },
    changeVariant(state, action) {
      const { id, oldVariant, newVariant } = action.payload;
      const source = state.items.find(item => item.id === id && item.variant === oldVariant);
      if (!source) return;
      const target = state.items.find(item => item.id === id && item.variant === newVariant);
      if (target) {
        target.quantity += source.quantity;
        state.items = state.items.filter(item => !(item.id === id && item.variant === oldVariant));
      } else {
        source.variant = newVariant;
      }
    },
    applyCoupon(state, action) {
      state.coupon = action.payload;
    },
    removeCoupon(state) {
      state.coupon = null;
    },
    toggleWishlist(state, action) {
      const id = action.payload;
      state.wishlist = state.wishlist.includes(id)
        ? state.wishlist.filter(item => item !== id)
        : [...state.wishlist, id];
    },
    clearCart(state) {
      state.items = [];
      state.coupon = null;
    },
  },
});

export const {
  addToCart, incrementItem, decrementItem, removeItem, changeVariant,
  restoreItem, applyCoupon, removeCoupon, toggleWishlist, clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
