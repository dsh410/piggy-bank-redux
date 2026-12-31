import type { Middleware } from 'redux';
import { BUY_WISH } from './actions';
import type { PiggyAction } from './actions';
import { selectCoins } from './selectors';
import type { RootState } from './selectors';

// Is this a "buy" note that costs more than we have?
const costsTooMuch = (note: PiggyAction, coins: number): boolean => (
  note.type === BUY_WISH && coins < note.amount
);

const buyGuard: Middleware<object, RootState> = (store) => (next) => (action) => (
  costsTooMuch(action as PiggyAction, selectCoins(store.getState()))
    ? action // stop: don't pass it on
    : next(action) // let it in
);

export default buyGuard;
