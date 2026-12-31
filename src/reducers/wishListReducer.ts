import {
  ADD_WISH,
  CLEAR_WISH_LIST,
  REMOVE_WISH,
  BUY_WISH,
} from '../actions';


// The label for the wish list's part of the store
export type WishListState = {
  items: string[];
};

// The label for the notes this reducer reads
type WishListAction = {
  type: string;
  item: string;
  index: number;
};

const startingState: WishListState = { items: [] };

export default function wishListReducer(state = startingState, action: WishListAction) {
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
