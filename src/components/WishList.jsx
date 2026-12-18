import { connect } from "react-redux";
import { addWish, clearWishList } from "../actions";

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
function WishList(props) {
  return (
    <div>
      <h1>Wish List</h1>

      <button onClick={() => props.onAddWish()}>`${props.items}`</button>
      <button onClick={() => props.onClearWishList()}>Spend 1</button>
    </div>
  );
}

// 2. READ: which data from the store becomes props
function mapStateToProps(state) {
  return {
    itmes: state.wishList.items,
  };
}

// 3. WRITE: which functions (that send notes) become props
function mapDispatchToProps(dispatch) {
  return {
    onAddWish: (items) => dispatch(addWish(items)),
    onClearWishList: () => dispatch(clearWishList(amount)),
  };
}

// 4. CONNECT: plug the plain component into the store
export default connect(mapStateToProps, mapDispatchToProps)(WishList);