'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

const getCartKey = (item) =>
    item.key || (item.variantId ? `${item.id}-${item.variantId}` : `${item.id}`);

export function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem('tokio_cart');
            if (saved) {
                const savedCart = JSON.parse(saved);
                if (Array.isArray(savedCart)) {
                    // Restore persisted cart after mount so server and initial client markup match.
                    // eslint-disable-next-line react-hooks/set-state-in-effect
                    setCart(savedCart.map((item) => ({ ...item, key: getCartKey(item) })));
                }
            }
        } catch (e) {
            console.error('Cart load error', e);
        }
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (hydrated) localStorage.setItem('tokio_cart', JSON.stringify(cart));
    }, [cart, hydrated]);

    const addToCart = useCallback((item) => {
        const key = getCartKey(item);
        setCart((prev) => {
            const existing = prev.find((i) => getCartKey(i) === key);
            if (existing) {
                return prev.map((i) => (getCartKey(i) === key ? { ...i, qty: i.qty + 1 } : i));
            }
            return [...prev, { ...item, key, qty: 1 }];
        });
    }, []);

    const removeFromCart = useCallback((key) => {
        setCart((prev) => prev.filter((i) => getCartKey(i) !== key));
    }, []);

    const updateQty = useCallback((key, delta) => {
        setCart((prev) =>
            prev.map((i) => (getCartKey(i) === key ? { ...i, qty: i.qty + delta } : i))
                .filter((i) => i.qty > 0)
        );
    }, []);

    const clearCart = useCallback(() => setCart([]), []);
    const toggleCart = useCallback(() => setIsOpen((v) => !v), []);
    const closeCart = useCallback(() => setIsOpen(false), []);
    const openCheckout = useCallback(() => { setIsOpen(false); setIsCheckoutOpen(true); }, []);
    const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

    const totalItems = cart.reduce((a, c) => a + c.qty, 0);
    const totalPrice = cart.reduce((a, c) => a + c.qty * c.price, 0);

    return (
        <CartContext.Provider value={{
            cart, isOpen, isCheckoutOpen, totalItems, totalPrice,
            addToCart, removeFromCart, updateQty, clearCart,
            toggleCart, closeCart, openCheckout, closeCheckout,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};