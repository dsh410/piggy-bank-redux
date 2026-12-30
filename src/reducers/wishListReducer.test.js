import wishListReducer from './wishListReducer';
import { addWish } from '../actions';

test('ADD_WISH adds a wish to the list', () => {
  const before = { items: [] };
  const after = wishListReducer(before, addWish('Gaming pc'));
  expect(after.items).toEqual(['Gaming pc']);
});
