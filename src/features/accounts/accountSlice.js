import { createSlice } from "@reduxjs/toolkit"


const initialState = {
    balance: 0,
    loan: 0,
    loanPurpose: '',
    isLoading: 'false'
}

const accountSlice = createSlice({
    name: 'account',
    initialState,
    reducers: {
        deposit(state, action) {
            state.balance = state.balance + action.payload
        },
        withdraw(state, action) {
            state.balance = state.balance - action.payload
        },
        requestLoan: {
            prepare(amount, purpose) {
                return {
                    payload: { amount, purpose },
                }
            },
            reducer(state, action) {
                if (state.loan > 0) return;
                state.loan = action.payload.amount
                state.loanPurpose = action.payload.loanPurpose
                state.balance = state.balance + action.payload.amount
            }
        },
        payLoan(state, action) {
            state.balance -= state.loan
            state.loan = 0
            state.loanPurpose = ""
        },
    }
})


export const { withdraw, requestLoan, payLoan } = accountSlice.actions
export default accountSlice.reducer

// export default function accountReducer(state = initialStateAccount, action) {
//     switch (action.type) {
//         case 'account/deposit':
//             return {
//                 ...state, balance: state.balance + action.payload
//             }
//         case 'account/withdraw':
//             return {
//                 ...state, balance: state.balance - action.payload
//             }
//         case 'account/requestLoan':
//             if (state.loan > 0) return state
//             return {
//                 ...state,
//                 loan: action.payload.amount,
//                 loanPurpose: action.payload.loanPurpose,
//                 balance: state.balance + action.payload.amount

//             }
//         case 'account/payLoan':
//             return {
//                 ...state,
//                 balance: state.balance - action.payload.amount

//             }
//         default:
//             return state
//     }
// }

export function deposit(amount, currency) {
    if (currency === 'USD')
        return {
            type: 'account/deposit', payload: amount
        }
    return async function (dispatch, getState) {
        // const res = await fetch(`https://api.frankfurter.dev/v2/rates?base=${currency}&quotes=USD&amount=${amount}`)
        const res = await fetch(
            "https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD"
        );
        const data = await res.json();

        const rate = data[0].rate;
        const converted = 100000 * rate;

        // console.log(converted);

        // const data = await res.json()
        // const converted = data?.rates?.USD
        dispatch({
            type: 'account/deposit', payload: converted
        })


    }

}

// export function withdraw(amount) {
//     return {
//         type: 'account/deposit', payload: amount
//     }

// }

// export function requestLoan(amount, loanPurpose) {
//     return {
//         type: 'account/requestLoan', payload: {
//             amount: amount,
//             loanPurpose: loanPurpose
//         }
//     }

// }

// export function F(amount) {
//     return {
//         type: 'account/deposit', payload: amount
//     }

// }