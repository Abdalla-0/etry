import { RootState } from "@/store";
import { createSelector } from "@reduxjs/toolkit";
export const getWishlistQuantitySelector = createSelector(
  (state: RootState) => state.wishlist.items,
  (items) => Object.keys(items).length,
);
