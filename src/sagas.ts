import {
  call,
  delay,
  put,
  takeEvery,
  takeLatest,
} from 'redux-saga/effects';
import {
  ADD_COIN_SLOWLY,
  SAVE_COINS_REQUEST,
  addCoins,
  saveCoinsFailure,
  saveCoinsSuccess,
} from './actions';
import saveCoinsToBank from './fakeBank';

// WORKER: does the slow job
export function* addCoinSlowlySaga() {
  yield delay(1000); // wait 1 second
  yield put(addCoins(1)); // then send the "add 1 coin" note
}

// WORKER: try to save to the pretend bank
export function* saveCoinsSaga() {
  try {
    yield call(saveCoinsToBank); // ask the bank, and wait for its answer
    yield put(saveCoinsSuccess()); // it worked: send the "done" note
  } catch (error) {
    yield put(saveCoinsFailure((error as Error).message)); // it broke: send the "failed" note // it broke: send the "failed" note
  }
}

// WATCHER: runs the right worker every time a note shows up
export default function* rootSaga() {
  yield takeEvery(ADD_COIN_SLOWLY, addCoinSlowlySaga);
  yield takeLatest(SAVE_COINS_REQUEST, saveCoinsSaga);
}
