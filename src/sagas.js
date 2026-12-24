import { delay, put, takeEvery } from 'redux-saga/effects';
import {
  ADD_COIN_SLOWLY,
  SAVE_COINS_REQUEST,
  addCoins,
  saveCoinsSuccess,
} from './actions';

// WORKER: does the slow job
function* addCoinSlowlySaga() {
  yield delay(1000); // wait 1 second
  yield put(addCoins(1)); // then send the "add 1 coin" note
}

// WORKER: pretend to save to a slow bank
function* saveCoinsSaga() {
  yield delay(2000); // the pretend bank takes 2 seconds
  yield put(saveCoinsSuccess()); // send the "done" note
}

// WATCHER: runs the right worker every time a note shows up
export default function* rootSaga() {
  yield takeEvery(ADD_COIN_SLOWLY, addCoinSlowlySaga);
  yield takeEvery(SAVE_COINS_REQUEST, saveCoinsSaga);
}
