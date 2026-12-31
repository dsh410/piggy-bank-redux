import { selectCoins, selectWishes } from './selectors';
import type { RootState } from './selectors';

// A pretend store with every box filled in
const fakeState: RootState = {
  bank: { coins: 7, isSaving: false, error: '' },
  wishList: { items: ['Bike'] },
};

test('selectCoins reads the coins from the store', () => {
  expect(selectCoins(fakeState)).toBe(7);
});

test('selectWishes reads the items from the store', () => {
  expect(selectWishes(fakeState)).toEqual(['Bike']);
});
