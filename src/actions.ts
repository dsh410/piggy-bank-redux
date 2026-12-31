// 1. ACTION TYPE CONSTANTS: the names of the notes, written once
export const ADD_COINS = 'ADD_COINS';
export const SPEND_COINS = 'SPEND_COINS';
export const BREAK_BANK = 'BREAK_BANK';
export const ADD_TEN_COINS = 'ADD_TEN_COINS';
export const ADD_WISH = 'ADD_WISH';
export const CLEAR_WISH_LIST = 'CLEAR_WISH_LIST';
export const REMOVE_WISH = 'REMOVE_WISH';
export const BUY_WISH = 'BUY_WISH';
export const ADD_COIN_SLOWLY = 'ADD_COIN_SLOWLY';
export const SAVE_COINS_REQUEST = 'SAVE_COINS_REQUEST';
export const SAVE_COINS_SUCCESS = 'SAVE_COINS_SUCCESS';
export const SAVE_COINS_FAILURE = 'SAVE_COINS_FAILURE';



// 2. ACTION CREATORS: little machines that write the notes for you
export function addCoins(amount:number) {
  return { type: ADD_COINS, amount };
}

export function spendCoins( amount:number ) {
  return { type: SPEND_COINS, amount };
}

export function breakBank() {
  return { type: BREAK_BANK };
}

export function addTenCoins() {
  return { type: ADD_TEN_COINS };
}

export function addWish(item:string) {
  return { type: ADD_WISH, item };
}

export function clearWishList() {
  return { type: CLEAR_WISH_LIST };
}

export function removeWish(index:number) {
  return { type: REMOVE_WISH, index };
}

export function buyWish(index: number, amount:number) {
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

export function saveCoinsFailure(message:string) {
  return { type: SAVE_COINS_FAILURE, message };
}
