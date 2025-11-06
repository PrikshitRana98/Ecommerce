import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState {
  itemIds: string[]; // Array of item IDs in cart
}

const initialState: CartState = {
  itemIds: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<string>) => {
      const itemId = action.payload;
      // Check if item already exists in cart
      if (!state.itemIds.includes(itemId)) {
        state.itemIds.push(itemId);
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const itemId = action.payload;
      state.itemIds = state.itemIds.filter((id) => id !== itemId);
    },
    clearCart: (state) => {
      state.itemIds = [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

