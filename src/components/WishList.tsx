import { connect } from 'react-redux';
import type { Dispatch } from 'redux';
import {
  addWish,
  clearWishList,
  removeWish,
  buyWish,
} from '../actions';
import type { PiggyAction } from '../actions';
import { selectWishes } from '../selectors';
import type { RootState } from '../selectors';

// The label for this component's props.
// "=> void" means the function gives nothing back.
type WishListProps = {
  items: string[];
  onAddWish: (item: string) => void;
  onClearWishList: () => void;
  onRemoveWish: (index: number) => void;
  onBuyWish: (index: number) => void;
};

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
// The { } in the line below pulls each prop out by name (called "destructuring").
function WishList({
  items,
  onAddWish,
  onClearWishList,
  onRemoveWish,
  onBuyWish,
}: WishListProps) {
  return (
    <div className="card">
      <h1>Wish List</h1>

      <div className="button-grid">
        <button type="button" onClick={() => onAddWish('Bike')}>Wish for a bike</button>
        <button type="button" onClick={() => onAddWish('Video game')}>
          Wish for a video game
        </button>
        <button type="button" onClick={() => onClearWishList()}>Clear wish list</button>
      </div>

      {/* A <ul> is an unordered list. Each wish becomes one <li> (list item). */}
      <ul className="wish-list">
        {items.map((item, index) => (
          // key helps React tell list items apart when the list changes.
          // Airbnb prefers a real id instead of the index. Our wishes have no id yet,
          // so we turn that rule off for this one line.
          // The wish text and its remove button share one <li>, so they stay on the same row.
          // eslint-disable-next-line react/no-array-index-key
          <li key={index} className="wish-item">
            <span className="wish-name">{item}</span>
            <button
              type="button"
              onClick={() => onRemoveWish(index)}
            >
              remove wish
            </button>
            <button
              type="button"
              onClick={() => onBuyWish(index)}
            >
              buy for 5 coins
            </button>
          </li>
        ))}
      </ul>

      {items.length === 0
        ? <p className="wish-empty">No wishes yet. Pick one above to start your list.</p>
        : null}
    </div>
  );
}

// 2. READ: which data from the store becomes props
function mapStateToProps(state: RootState) {
  return {
    // The name on the left is the prop. It must match props.items above.
    items: selectWishes(state),
  };
}

// 3. WRITE: which functions (that send notes) become props
function mapDispatchToProps(dispatch: Dispatch<PiggyAction>) {
  return {
    onAddWish: (item: string) => dispatch(addWish(item)),
    onClearWishList: () => dispatch(clearWishList()),
    onRemoveWish: (index: number) => dispatch(removeWish(index)),
    onBuyWish: (index: number) => dispatch(buyWish(index, 5)),
  };
}

// 4. CONNECT: plug the plain component into the store
export default connect(mapStateToProps, mapDispatchToProps)(WishList);
