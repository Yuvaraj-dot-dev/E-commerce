import { createSlice } from "@reduxjs/toolkit";
import { addItemToCart } from "./CartThunks";

const initialState: any = {
    cart: null,
    status: 'idle',
    error: null,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Your synchronous reducers here if needed
    },
    extraReducers: (builder) => {
        builder
            .addCase(addItemToCart.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(addItemToCart.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.cart = action.payload; // Update cart with API response
            })
            .addCase(addItemToCart.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || "Failed to add item";
            });
    },
});

export default cartSlice.reducer;
