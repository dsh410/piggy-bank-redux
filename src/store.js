import {
  createStore,
  combineReducers,
} from 'redux';
import bankReducer from './reducers/bankReducer';
import wishListReducer from './reducers/wishListReducer';

// Glue the two rule books together into one big rule book
const rootReducer = combineReducers({
  bank: bankReducer,
  wishList: wishListReducer,
});

const store = createStore(rootReducer);

export default store;
