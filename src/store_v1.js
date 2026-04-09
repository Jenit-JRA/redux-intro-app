import { createStore, combineReducers, applyMiddleware } from 'redux';
import accountReducer from './features/accounts/accountSlice';
import amountReducer from './features/customers/customerSlice';
import { thunk } from "redux-thunk"
const rootReducer = combineReducers({
    amount: amountReducer,
    account: accountReducer
})
const store = createStore(rootReducer, applyMiddleware(thunk))


export default store