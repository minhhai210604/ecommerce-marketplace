import { createSlice } from "@reduxjs/toolkit";

const cartFromStorage = JSON.parse(localStorage.getItem("cart")) || {};

const initialState = {
    items: cartFromStorage,
    cartCount: Object.values(cartFromStorage).reduce((a, b) => a + b, 0),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addCart: (state, action) => {
            const { productId, qty = 1 } = action.payload;
            state.items[productId] = (state.items[productId] || 0) + qty;
        },

        increaseQty: (state, action) => {
            const id = action.payload;
            state.items[id]++;
        },

        decreaseQty: (state, action) => {
            const id = action.payload;
            if (state.items[id] > 1) {
                state.items[id]--;
            }
        },

        removeItem: (state, action) => {
            delete state.items[action.payload];
        },
    },
});

export const { addCart, increaseQty, decreaseQty, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
