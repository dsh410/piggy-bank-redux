import { delay, put, takeEvery } from 'redux-saga/effects';
import { ADD_COIN_SLOWLY, addCoins } from './actions';

// WORKER: does the slow job
function* addCoinSlowlySaga() {
  yield delay(1000); // wait 1 second
  yield put(addCoins(1)); // then send the "add 1 coin" note
}

// WATCHER: runs the worker every time the note shows up
export default function* rootSaga() {
  yield takeEvery(ADD_COIN_SLOWLY, addCoinSlowlySaga);
}
