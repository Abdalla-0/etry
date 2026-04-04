import { createSlice } from "@reduxjs/toolkit";

type WishlistState = {
  items: Record<string, boolean>;
  isLoading: boolean;
};
const initialState: WishlistState = {
  items: {},
  isLoading: false,
};
export const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlistItem: (state, action) => {
      const id = action.payload;

      if (state.items[id]) {
        delete state.items[id];
      } else {
        state.items[id] = true;
      }
    },
  },
});

export const { toggleWishlistItem } = wishlistSlice.actions;
export default wishlistSlice.reducer;
