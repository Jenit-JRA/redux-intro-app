import { createStore, combineReducers } from 'redux';

const initialStateAccount = {
    balance: 0,
    loan: 0,
    loanPurpose: ''
}
const initialStateCustomer = {
    fullName: '',
    nationalID: '',
    createdAt: ''
}

function accountReducer(state = initialStateAccount, action) {
    switch (action.type) {
        case 'account/deposit':
            return {
                ...state, balance: state.balance + action.payload
            }
        case 'account/withdraw':
            return {
                ...state, balance: state.balance - action.payload
            }
        case 'account/requestLoan':
            if (state.loan > 0) return state
            return {
                ...state,
                loan: action.payload.amount,
                loanPurpose: action.payload.loanPurpose,
                balance: state.balance + action.payload.amount

            }
        default:
            return state
    }
}
function amountReducer(state = initialStateCustomer, action) {
    switch (action.type) {
        case 'customer/createCustomer':
            return {
                ...state,
                fullName: action.payload.fullName,
                nationalID: action.payload.nationalID,
                createdAt: action.payload.createdAt
            }
        case 'account/updateName':
            return {
                ...state,
                fullName: action.payload.fullName
            }
        default:
            return state
    }
}
const rootReducer = combineReducers({
    amount: amountReducer,
    account: accountReducer
})
const store = createStore(rootReducer)
// store.dispatch({ type: 'account/deposit', payload: 500 })
// store.dispatch({ type: 'account/withdraw', payload: 300 })
// store.dispatch({
//     type: 'account/requestLoan', payload: {
//         amount: 1000,
//         loanPurpose: 'to buy a car'
//     }
// })

// console.log('hey redux')

function deposit(amount) {
    return {
        type: 'account/deposit', payload: amount
    }
}

function withdraw(amount) {
    return {
        type: 'account/deposit', payload: amount
    }

}

function requestLoan(amount, loanPurpose) {
    return {
        type: 'account/deposit', payload: {
            amount: amount,
            loanPurpose: loanPurpose
        }
    }

}

function payLoan(amount) {
    return {
        type: 'account/deposit', payload: amount
    }

}
store.dispatch(deposit(500))
store.dispatch(createCustomer('jenit', '234234'))

function createCustomer(fullName, nationalID) {
    return {
        type: 'customer/createCustomer', payload: {
            fullName, nationalID, createdAt: new Date().toISOString()
        },
    }
}
function updateName(fullName) {
    return {
        type: 'account/updateName', payload: {
            fullName
        },
    }
}

console.log(store.getState())