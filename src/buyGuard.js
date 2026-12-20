import { BUY_WISH } from './actions';

const buyGuard = (store) => (next) => (action) => (
  action.type === BUY_WISH && store.getState().bank.coins < action.amount
    ? action // stop: don't pass it on
    : next(action) // let it in
);

export default buyGuard;
