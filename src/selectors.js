// SELECTORS: little functions that read one thing from the store
export const selectCoins = (state) => state.bank.coins;
export const selectIsSaving = (state) => state.bank.isSaving;
export const selectError = (state) => state.bank.error;
export const selectWishes = (state) => state.wishList.items;
