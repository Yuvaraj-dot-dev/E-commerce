// cartThunks.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { RootState } from "../Store"; // adjust this import to your actual store path

export const addItemToCart = createAsyncThunk(
    "cart/addItemToCart",
    async (
        payload: { userId: number; product: { id: number; quantity: number } },
        { getState }
    ) => {
        const state = getState() as RootState;
        const currentCart: any = state.CartState.cart;

        let updatedProducts;

        if (currentCart && currentCart.products?.length > 0) {
            const existingProduct = currentCart.products.find(
                (item: any) => item.id === payload.product.id
            );

            if (existingProduct) {
                // ✅ Product exists, increase quantity
                updatedProducts = currentCart.products.map((item: any) =>
                    item.id === payload.product.id
                        ? { ...item, quantity: item.quantity + payload.product.quantity }
                        : item
                );
            } else {
                // ➕ Product not in cart, add it
                updatedProducts = [...currentCart.products, payload.product];
            }
        } else {
            // 🆕 No cart yet
            updatedProducts = [payload.product];
        }

        const response = await fetch("https://dummyjson.com/carts/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId: payload.userId,
                products: updatedProducts,
            }),
        });

        if (!response.ok) {
            throw new Error("Failed to add item to cart");
        }

        const data = await response.json();
        return data;
    }
);
