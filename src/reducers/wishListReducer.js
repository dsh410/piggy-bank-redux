import {
  ADD_WISH,
  CLEAR_WISH_LIST,
  REMOVE_WISH,
  BUY_WISH,
} from '../actions';

const startingState = { items: [] };

export default function wishListReducer(state = startingState, action) {
  switch (action.type) {
    case ADD_WISH:
      // Make a NEW list: copy the old items, then add the new one at the end
      return { items: [...state.items, action.item] };
    case CLEAR_WISH_LIST:
      // Empty list
      return { items: [] };
    case BUY_WISH:
      return { items: state.items.toSpliced(action.index, 1) };
    case REMOVE_WISH:
      // make a new list without the item at this spot
      return { items: state.items.toSpliced(action.index, 1) };
    default:
      return state;
  }
}
