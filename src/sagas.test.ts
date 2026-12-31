import { call, delay, put } from 'redux-saga/effects';
import { addCoins, saveCoinsFailure } from './actions';
import saveCoinsToBank from './fakeBank';
import { addCoinSlowlySaga, saveCoinsSaga } from './sagas';

test('addCoinSlowlySaga waits 1 second, then adds 1 coin', () => {
  const saga = addCoinSlowlySaga();
  expect(saga.next().value).toEqual(delay(1000));
  expect(saga.next().value).toEqual(put(addCoins(1)));
  expect(saga.next().done).toBe(true);
});

test('saveCoinsSaga sends a FAILURE note when the bank breaks', () => {
  const saga = saveCoinsSaga();
  expect(saga.next().value).toEqual(call(saveCoinsToBank));
  const pretendError = new Error('The bank is closed.');
  expect(saga.throw(pretendError).value).toEqual(put(saveCoinsFailure('The bank is closed.')));
});
