import { createStore } from "redux";
import { ADD_COINS, SPEND_COINS, BREAK_BANK } from "./actions";

const startingState = { coins: 0 };

function bankReducer(state = startingState, action) {
  switch (action.type) {
    case ADD_COINS:
      return { coins: state.coins + action.amount };
    case SPEND_COINS:
      return { coins: state.coins - action.amount };
      case BREAK_BANK:
      return { coins: 0 };
    default:
      return state;
  }
}

export const store = createStore(bankReducer);