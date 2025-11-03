import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // {id, name, price, quantity, img}
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const existing = state.items.find(p => p.id === action.payload.id);
      if (!existing) state.items.push({ ...action.payload, quantity: 1 });
    },
    increase: (state, action) => {
      const item = state.items.find(p => p.id === action.payload);
      if (item) item.quantity++;
    },
    decrease: (state, action) => {
      const item = state.items.find(p => p.id === action.payload);
      if (item && item.quantity > 1) item.quantity--;
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
  },
});

export const { addItem, increase, decrease, removeItem } = cartSlice.actions;
export default cartSlice.reducer;
