import {
  ADD_COINS,
  SPEND_COINS,
  BREAK_BANK,
  ADD_TEN_COINS,
  BUY_WISH,
  SAVE_COINS_REQUEST,
  SAVE_COINS_SUCCESS,
  SAVE_COINS_FAILURE,
} from '../actions';

export type BankState = {
  coins: number;
  isSaving:boolean;
  error:string;

}

type BankAction = {
  type:string;
  amount:number;
  message:string;
}
const startingState = { coins: 0, isSaving: false, error: '' };


export default function bankReducer(
  state: BankState = startingState,
  action: BankAction,
): BankState {
  switch (action.type) {
    case ADD_COINS:
      return { ...state, coins: state.coins + action.amount };
    case SPEND_COINS:
      // Only spend if there are enough coins. Otherwise keep the old state.
      return state.coins >= action.amount
        ? { ...state, coins: state.coins - action.amount }
        : state;
    case BREAK_BANK:
      return { ...state, coins: 0 };
    case ADD_TEN_COINS:
      return { ...state, coins: state.coins + 10 };
    case BUY_WISH:
      return state.coins >= action.amount
        ? { ...state, coins: state.coins - action.amount }
        : state;
    case SAVE_COINS_REQUEST:
      return { ...state, isSaving: true, error: '' };
    case SAVE_COINS_SUCCESS:
      return { ...state, isSaving: false };
    case SAVE_COINS_FAILURE:
      return { ...state, isSaving: false, error: action.message };
    default:
      return state;
  }
}
