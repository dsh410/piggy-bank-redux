import { connect } from "react-redux";
import {
  addCoins,
  spendCoins,
  breakBank,
  addTenCoins
} from "../actions";

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
function PiggyBank(props) {
  return (
    <div>
      <h1>Piggy Bank: {props.coins} coins</h1>

      <button onClick={() => props.onAdd(1)}>Add 1</button>
      <button onClick={() => props.onSpend(1)}>Spend 1</button>
      <button onClick={() => props.onAddTen()}>Add 10</button>
      <button onClick={() => props.onBreak()}>Break bank</button>
    </div>
  );
}

// 2. READ: which data from the store becomes props
function mapStateToProps(state) {
  return {
    coins: state.bank.coins,
  };
}

// 3. WRITE: which functions (that send notes) become props
function mapDispatchToProps(dispatch) {
  return {
    onAdd: (amount) => dispatch(addCoins(amount)),
    onSpend: (amount) => dispatch(spendCoins(amount)),
    onAddTen: () => dispatch(addTenCoins()),
    onBreak: () => dispatch(breakBank()),
  };
}

// 4. CONNECT: plug the plain component into the store
export default connect(mapStateToProps, mapDispatchToProps)(PiggyBank);