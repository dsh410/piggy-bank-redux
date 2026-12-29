import {
  applyMiddleware,
  combineReducers,
  compose,
  createStore,
} from 'redux';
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

// Use the Redux DevTools helper when the browser extension is installed.
// Otherwise use plain compose.
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

// Middleware and DevTools are both enhancers, so compose chains them together.
const store = createStore(
  rootReducer,
  composeEnhancers(applyMiddleware(buyGuard, sagaMiddleware)),
);
sagaMiddleware.run(rootSaga);

export default store;
