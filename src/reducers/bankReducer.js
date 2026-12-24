import {
  ADD_COINS,
  SPEND_COINS,
  BREAK_BANK,
  ADD_TEN_COINS,
  BUY_WISH,
  SAVE_COINS_REQUEST,
  SAVE_COINS_SUCCESS,
} from '../actions';

const startingState = { coins: 0, isSaving: false };

export default function bankReducer(state = startingState, action) {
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
      return { ...state, isSaving: true };
    case SAVE_COINS_SUCCESS:
      return { ...state, isSaving: false };
    default:
      return state;
  }
}
