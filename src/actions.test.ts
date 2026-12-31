import {
  ADD_COINS, BUY_WISH, addCoins, buyWish,
} from './actions';

test('addCoins writes an ADD_COINS note with the amount', () => {
  const note = addCoins(1);
  expect(note).toEqual({ type: ADD_COINS, amount: 1 });
});

test('buyWish writes a BUY_WISH note with the index and price', () => {
  const note = buyWish(0, 5);
  expect(note).toEqual({ type: BUY_WISH, index: 0, amount: 5 });
});
