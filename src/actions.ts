// 1. ACTION TYPE CONSTANTS: the names of the notes, written once.
// "as const" labels each one with its exact name, not just "some string".
export const ADD_COINS = 'ADD_COINS' as const;
export const SPEND_COINS = 'SPEND_COINS' as const;
export const BREAK_BANK = 'BREAK_BANK' as const;
export const ADD_TEN_COINS = 'ADD_TEN_COINS' as const;
export const ADD_WISH = 'ADD_WISH' as const;
export const CLEAR_WISH_LIST = 'CLEAR_WISH_LIST' as const;
export const REMOVE_WISH = 'REMOVE_WISH' as const;
export const BUY_WISH = 'BUY_WISH' as const;
export const ADD_COIN_SLOWLY = 'ADD_COIN_SLOWLY' as const;
export const SAVE_COINS_REQUEST = 'SAVE_COINS_REQUEST' as const;
export const SAVE_COINS_SUCCESS = 'SAVE_COINS_SUCCESS' as const;
export const SAVE_COINS_FAILURE = 'SAVE_COINS_FAILURE' as const;

// 2. ACTION CREATORS: little machines that write the notes for you
export function addCoins(amount: number) {
  return { type: ADD_COINS, amount };
}

export function spendCoins(amount: number) {
  return { type: SPEND_COINS, amount };
}

export function breakBank() {
  return { type: BREAK_BANK };
}

export function addTenCoins() {
  return { type: ADD_TEN_COINS };
}

export function addWish(item: string) {
  return { type: ADD_WISH, item };
}

export function clearWishList() {
  return { type: CLEAR_WISH_LIST };
}

export function removeWish(index: number) {
  return { type: REMOVE_WISH, index };
}

export function buyWish(index: number, amount: number) {
  return { type: BUY_WISH, index, amount };
}

export function addCoinSlowly() {
  return { type: ADD_COIN_SLOWLY };
}

export function saveCoinsRequest() {
  return { type: SAVE_COINS_REQUEST };
}

export function saveCoinsSuccess() {
  return { type: SAVE_COINS_SUCCESS };
}

export function saveCoinsFailure(message: string) {
  return { type: SAVE_COINS_FAILURE, message };
}

// 3. THE LABEL FOR EVERY NOTE: a note is one of the shapes made above.
// ReturnType means "whatever this function gives back", and | means "or".
export type PiggyAction =
  | ReturnType<typeof addCoins>
  | ReturnType<typeof spendCoins>
  | ReturnType<typeof breakBank>
  | ReturnType<typeof addTenCoins>
  | ReturnType<typeof addWish>
  | ReturnType<typeof clearWishList>
  | ReturnType<typeof removeWish>
  | ReturnType<typeof buyWish>
  | ReturnType<typeof addCoinSlowly>
  | ReturnType<typeof saveCoinsRequest>
  | ReturnType<typeof saveCoinsSuccess>
  | ReturnType<typeof saveCoinsFailure>;
