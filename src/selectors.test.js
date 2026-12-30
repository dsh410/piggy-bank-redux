import { selectCoins, selectWishes } from './selectors';

test('selectCoins reads the coins from the store', () => {
  const fakeState = { bank: { coins: 7 } };
  expect(selectCoins(fakeState)).toBe(7);
});

test('selectWishes reads the items from the store', () => {
  const fakeState = { wishList: { items: ['Bike'] } };
  expect(selectWishes(fakeState)).toEqual(['Bike']);
});
