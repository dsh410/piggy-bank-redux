import { connect } from 'react-redux';
import {
  addCoins,
  spendCoins,
  breakBank,
  addTenCoins,
  addCoinSlowly,
  saveCoinsRequest,
} from '../actions';
import { selectCoins, selectIsSaving, selectError } from '../selectors';

// 1. A PLAIN component. It knows nothing about Redux.
// It just uses props, like any normal React component.
// The { } in the line below pulls each prop out by name (called "destructuring").
function PiggyBank({
  coins,
  onAdd,
  onSpend,
  onAddTen,
  onBreak,
  onAddSlowly,
  onSave,
  isSaving,
  error,
}) {
  return (
    <div className="card">
      <h1>{`Piggy Bank: ${coins} coins`}</h1>

      <div className="button-grid">
        <button type="button" className="button-main" onClick={() => onAdd(1)}>Add 1</button>
        <button type="button" onClick={() => onSpend(1)}>Spend 1</button>
        <button type="button" onClick={() => onAddTen()}>Add 10</button>
        <button type="button" onClick={() => onBreak()}>Break bank</button>
        <button type="button" onClick={() => onAddSlowly()}>Add 1 slowly</button>
        <button type="button" onClick={() => onSave()}>Save to bank</button>
      </div>

      {/* The role tells screen readers to read these messages out loud when they change */}
      <div className="messages">
        <p role="status">{isSaving ? 'Saving...' : ''}</p>
        <p className="message-error" role="alert">{error}</p>
      </div>
    </div>
  );
}

// 2. READ: which data from the store becomes props
function mapStateToProps(state) {
  return {
    coins: selectCoins(state),
    isSaving: selectIsSaving(state),
    error: selectError(state),
  };
}

// 3. WRITE: which functions (that send notes) become props
function mapDispatchToProps(dispatch) {
  return {
    onAdd: (amount) => dispatch(addCoins(amount)),
    onSpend: (amount) => dispatch(spendCoins(amount)),
    onAddTen: () => dispatch(addTenCoins()),
    onBreak: () => dispatch(breakBank()),
    onAddSlowly: () => dispatch(addCoinSlowly()),
    onSave: () => dispatch(saveCoinsRequest()),
  };
}

// 4. CONNECT: plug the plain component into the store
export default connect(mapStateToProps, mapDispatchToProps)(PiggyBank);
