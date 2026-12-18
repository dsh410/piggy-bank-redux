import { createStore } from "redux";

// 1. STATE: what the bank starts with
const startingState = { coins: 0 };

// 2. REDUCER: the rule book
function bankReducer(state = startingState, action) {
  switch (action.type) {
    case "ADD_COINS":
      return { coins: state.coins + action.amount };
    case "ADD_TEN_COINS":
      return { coins: state.coins + 10 };
    case "SPEND_COINS":
      return { coins: state.coins - action.amount };
      case "BREAK_BANK":
        return { coins: state.coins = 0};
    default:
      return state;
  }
}

// 3. STORE: the real piggy bank (from the redux library)
export const store = createStore(bankReducer);