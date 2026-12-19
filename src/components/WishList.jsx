import { connect } from 'react-redux';
import {
  addWish,
  clearWishList,
} from '../actions';

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
// The { } in the line below pulls each prop out by name (called "destructuring").
function WishList({ items, onAddWish, onClearWishList }) {
  return (
    <div>
      <h1>Wish List</h1>

      <button type="button" onClick={() => onAddWish('Bike')}>Wish for a bike</button>
      <button type="button" onClick={() => onAddWish('Video game')}>
        Wish for a video game
      </button>
      <button type="button" onClick={() => onClearWishList()}>Clear wish list</button>

      {/* A <ul> is an unordered list. Each wish becomes one <li> (list item). */}
      <ul>
        {items.map((item, index) => (
          // key helps React tell list items apart when the list changes.
          // Airbnb prefers a real id instead of the index. Our wishes have no id yet,
          // so we turn that rule off for this one line.
          // eslint-disable-next-line react/no-array-index-key
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// 2. READ: which data from the store becomes props
function mapStateToProps(state) {
  return {
    // The name on the left is the prop. It must match props.items above.
    items: state.wishList.items,
  };
}

// 3. WRITE: which functions (that send notes) become props
function mapDispatchToProps(dispatch) {
  return {
    onAddWish: (item) => dispatch(addWish(item)),
    onClearWishList: () => dispatch(clearWishList()),
  };
}

// 4. CONNECT: plug the plain component into the store
export default connect(mapStateToProps, mapDispatchToProps)(WishList);
