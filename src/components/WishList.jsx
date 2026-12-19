import { connect } from "react-redux";
import {
  addWish,
  clearWishList
} from "../actions";

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
function WishList(props) {
  return (
    <div>
      <h1>Wish List</h1>

      <button onClick={() => props.onAddWish("Bike")}>Wish for a bike</button>
      <button onClick={() => props.onAddWish("Video game")}>
        Wish for a video game
      </button>
      <button onClick={() => props.onClearWishList()}>Clear wish list</button>

      {/* A <ul> is an unordered list. Each wish becomes one <li> (list item). */}
      <ul>
        {props.items.map((item, index) => (
          // key helps React tell list items apart when the list changes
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
