"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "@/utils/api";
import { STORE_ID } from "@/utils/catalog";
import { FEATURES } from "@/config/features";

const CartWishlistContext = createContext();

const CART_SESSION_KEY = "leaves_cart_session";
const CART_STORAGE_KEY = "leaves_cart";
const WISHLIST_STORAGE_KEY = "leaves_wishlist";

function mapServerCartItems(serverCartData) {
  const items = Array.isArray(serverCartData?.items) ? serverCartData.items : [];
  return items.map((it) => ({
    cartItemId: it.cartItemId,
    variantId: it.variantId || null,
    quantity: Number(it.quantity) || 1,
    availableStock: Number(it.availableStock ?? 99),
    isOutOfStock: Boolean(it.isOutOfStock),
    product: {
      id: it.productId,
      name: it.name,
      price: Number(it.unitPrice || 0).toFixed(2),
      mrp: it.mrp,
      image: it.image || "/prod_ceramide.png",
      category: "Botanical Care",
    },
  }));
}

export function CartWishlistProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [sessionToken, setSessionToken] = useState(null);
  const [cartSummary, setCartSummary] = useState(null);
  const [cartLoading, setCartLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [isClient, setIsClient] = useState(false);

  const fetchServerCart = useCallback(async (tokenToUse) => {
    const activeToken = tokenToUse || sessionToken;
    if (!activeToken) return;
    try {
      setCartLoading(true);
      const res = await api.get("/cart", {
        params: {
          storeId: STORE_ID,
          sessionToken: activeToken,
        },
      });
      if (res?.data) {
        const mapped = mapServerCartItems(res.data);
        setCart(mapped);
        setCartSummary(res.data.summary || null);
      }
    } catch (err) {
      console.warn("Could not sync cart from CPanel backend:", err?.message);
    } finally {
      setCartLoading(false);
    }
  }, [sessionToken]);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedSession = localStorage.getItem(CART_SESSION_KEY);
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      const storedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);

      if (storedCart) {
        try {
          setCart(JSON.parse(storedCart));
        } catch (e) {
          console.error(e);
        }
      }
      if (storedWishlist) {
        try {
          setWishlist(JSON.parse(storedWishlist));
        } catch (e) {
          console.error(e);
        }
      }
      if (savedSession) {
        setSessionToken(savedSession);
        fetchServerCart(savedSession);
      }
    } catch (e) {
      console.error(e);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } catch {}
    }
  }, [cart, isClient]);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
      } catch {}
    }
  }, [wishlist, isClient]);

  const persistSessionToken = (token) => {
    if (!token) return;
    setSessionToken(token);
    try {
      localStorage.setItem(CART_SESSION_KEY, token);
    } catch {}
  };

  const addToCart = async (product, quantity = 1, variantId = null) => {
    if (!FEATURES.cart || !product) return;
    const targetProductId = Number(product.id);
    const qty = Number(quantity) || 1;
    setActionLoadingId(targetProductId);

    // Optimistic local state update
    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) =>
          Number(item.product.id) === targetProductId &&
          (item.variantId || null) === (variantId || null)
      );
      if (existing) {
        return prevCart.map((item) =>
          Number(item.product.id) === targetProductId &&
          (item.variantId || null) === (variantId || null)
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prevCart, { product, variantId: variantId || null, quantity: qty }];
    });

    try {
      const payload = {
        storeId: STORE_ID,
        productId: targetProductId,
        quantity: qty,
      };
      if (sessionToken) payload.sessionToken = sessionToken;
      if (variantId) payload.variantId = variantId;

      const res = await api.post("/cart", payload);
      if (res?.data) {
        if (res.data.sessionToken) {
          persistSessionToken(res.data.sessionToken);
        }
        setCart(mapServerCartItems(res.data));
        setCartSummary(res.data.summary || null);
      }
    } catch (err) {
      console.warn("Backend cart add fallback to local:", err?.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const removeFromCart = async (productId, variantId = null) => {
    const targetId = Number(productId);
    setActionLoadingId(targetId);

    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            Number(item.product.id) === targetId &&
            (variantId === undefined || (item.variantId || null) === (variantId || null))
          )
      )
    );

    if (!sessionToken) {
      setActionLoadingId(null);
      return;
    }

    try {
      const params = {
        storeId: STORE_ID,
        sessionToken,
        productId: targetId,
      };
      if (variantId) params.variantId = variantId;
      const res = await api.delete("/cart", { params });
      if (res?.data) {
        setCart(mapServerCartItems(res.data));
        setCartSummary(res.data.summary || null);
      }
    } catch (err) {
      console.warn("Backend cart remove fallback:", err?.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const updateQuantity = async (productId, quantity, variantId = null) => {
    if (quantity <= 0) {
      return removeFromCart(productId, variantId);
    }
    const targetId = Number(productId);
    setActionLoadingId(targetId);

    setCart((prevCart) =>
      prevCart.map((item) =>
        Number(item.product.id) === targetId &&
        (item.variantId || null) === (variantId || null)
          ? { ...item, quantity }
          : item
      )
    );

    if (!sessionToken) {
      setActionLoadingId(null);
      return;
    }

    try {
      const res = await api.put("/cart", {
        storeId: STORE_ID,
        sessionToken,
        productId: targetId,
        variantId: variantId || null,
        quantity: Number(quantity),
      });
      if (res?.data) {
        setCart(mapServerCartItems(res.data));
        setCartSummary(res.data.summary || null);
      }
    } catch (err) {
      console.warn("Backend cart update fallback:", err?.message);
    } finally {
      setActionLoadingId(null);
    }
  };

  const clearCart = async () => {
    setCart([]);
    setCartSummary(null);
    if (!sessionToken) return;
    try {
      await api.delete("/cart", {
        params: {
          storeId: STORE_ID,
          sessionToken,
          action: "clear",
        },
      });
    } catch (err) {
      console.warn("Backend cart clear warning:", err?.message);
    }
  };

  const toggleWishlist = (product) => {
    if (!FEATURES.wishlist || !product) return;
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => Number(item.id) === Number(product.id));
      if (exists) {
        return prevWishlist.filter((item) => Number(item.id) !== Number(product.id));
      }
      return [...prevWishlist, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => Number(item.id) === Number(productId));
  };

  return (
    <CartWishlistContext.Provider
      value={{
        cart,
        wishlist,
        sessionToken,
        cartSummary,
        cartLoading,
        actionLoadingId,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        refreshCart: () => fetchServerCart(sessionToken),
      }}
    >
      {children}
    </CartWishlistContext.Provider>
  );
}

export function useCartWishlist() {
  const context = useContext(CartWishlistContext);
  if (!context) {
    throw new Error("useCartWishlist must be used within a CartWishlistProvider");
  }
  return context;
}
