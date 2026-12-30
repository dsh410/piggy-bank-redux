import { BUY_WISH } from './actions';
import { selectCoins } from './selectors';

const buyGuard = (store) => (next) => (action) => (
  action.type === BUY_WISH && selectCoins(store.getState()) < action.amount
    ? action // stop: don't pass it on
    : next(action) // let it in
);

export default buyGuard;
