import accountReducer from './features/accounts/accountSlice';
import amountReducer from './features/customers/customerSlice';


import { configureStore } from "@reduxjs/toolkit"

const store = configureStore({
    reducer: {
        account: accountReducer,
        amount: amountReducer
    }
})



export default store