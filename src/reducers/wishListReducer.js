import { ADD_WISH, CLEAR_WISH_LIST } from "../actions";

const startingState = { items: [] };

export default function wishListReducer(state = startingState, action) {
  switch (action.type) {
    case ADD_WISH:
      // Make a NEW list: copy the old items, then add the new one at the end
      return { items: [...state.items, action.item] };
      case CLEAR_WISH_LIST:
        // Make a NEW list: copy the old items, then add the new one at the end
        return { items: [] };
    default:
      return state;
  }
}