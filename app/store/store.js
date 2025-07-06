import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./features/userSlice";
import cartReducer from "./features/cartSlice";
import searchReducer from "./features/searchSlice";

const loadCartFromLocalStorage = () => {
  try {
    const serializedCart = localStorage.getItem('cart');
    return serializedCart ? JSON.parse(serializedCart) : undefined;
  } catch (e) {
    return undefined;
  }
};

const saveCartToLocalStorage = (state) => {
  try {
    const serializedCart = JSON.stringify(state.cart);
    localStorage.setItem('cart', serializedCart);
  } catch (e) {
    console.warn("Cart save failed:", e);
  }
};

const preloadedState = {
  cart: loadCartFromLocalStorage() || { items: [] }  
};

const store = configureStore({
  reducer: {
    user: userReducer,
    cart: cartReducer,
    search: searchReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveCartToLocalStorage(store.getState());
})

export default store;
       