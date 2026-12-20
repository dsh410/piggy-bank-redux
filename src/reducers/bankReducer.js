import {
  ADD_COINS,
  SPEND_COINS,
  BREAK_BANK,
  ADD_TEN_COINS,
  BUY_WISH,
} from '../actions';

const startingState = { coins: 0 };

export default function bankReducer(state = startingState, action) {
  switch (action.type) {
    case ADD_COINS:
      return { coins: state.coins + action.amount };
    case SPEND_COINS:
      // Only spend if there are enough coins. Otherwise keep the old state.
      return state.coins >= action.amount
        ? { coins: state.coins - action.amount }
        : state;
    case BREAK_BANK:
      return { coins: 0 };
    case ADD_TEN_COINS:
      return { coins: state.coins + 10 };
    case BUY_WISH:
      return state.coins >= action.amount
        ? { coins: state.coins - action.amount }
        : state;
    default:
      return state;
  }
}
