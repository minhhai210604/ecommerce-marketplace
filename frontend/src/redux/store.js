import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

store.subscribe(() => {
    const cartItems = store.getState().cart.items;
    localStorage.setItem("cart", JSON.stringify(cartItems));
});