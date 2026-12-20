import { applyMiddleware, createStore, combineReducers } from 'redux';
import createSagaMiddleware from 'redux-saga';
import buyGuard from './buyGuard';
import bankReducer from './reducers/bankReducer';
import wishListReducer from './reducers/wishListReducer';
import rootSaga from './sagas';

// Glue the two rule books together into one big rule book
const rootReducer = combineReducers({
  bank: bankReducer,
  wishList: wishListReducer,
});

const sagaMiddleware = createSagaMiddleware();
const store = createStore(rootReducer, applyMiddleware(buyGuard, sagaMiddleware));
sagaMiddleware.run(rootSaga);

export default store;
