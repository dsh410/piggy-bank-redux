import bankReducer from './bankReducer';
import { addCoins, spendCoins } from '../actions';

test('ADD_COINS adds coins to the bank', () => {
  const before = { coins: 2, isSaving: false, error: '' };
  const after = bankReducer(before, addCoins(3));
  expect(after.coins).toBe(5);
});

test('SPEND_COINS does nothing when there are not enough coins', () => {
  const before = { coins: 2, isSaving: false, error: '' };
  const after = bankReducer(before, spendCoins(6));
  expect(after).toBe(before);
});
