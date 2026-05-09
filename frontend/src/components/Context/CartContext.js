import { createContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const cart = JSON.parse(localStorage.getItem("cart")) || {};
        console.log(cart);
        const totalQty = Object.values(cart);
        totalQty.reduce((sum, qty) => sum + qty, 0);
        setCartCount(totalQty);
    }, []);

    const updateCartCount = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || {};
        const totalQty = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
        setCartCount(totalQty);
    };

    return (
        <CartContext.Provider value={{ cartCount, updateCartCount }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartContext;
