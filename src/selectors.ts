import type { BankState } from './reducers/bankReducer';
import type { WishListState } from './reducers/wishListReducer';

// The label for the whole store: one box for each reducer
export type RootState = {
  bank: BankState;
  wishList: WishListState;
};

// SELECTORS: little functions that read one thing from the store
export const selectCoins = (state: RootState): number => state.bank.coins;
export const selectIsSaving = (state: RootState): boolean => state.bank.isSaving;
export const selectError = (state: RootState): string => state.bank.error;
export const selectWishes = (state: RootState): string[] => state.wishList.items;
