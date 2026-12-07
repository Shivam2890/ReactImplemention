import { createSlice } from '@reduxjs/toolkit';

//1 create slice
//2 create store

const initialState = {
    count: 0
}

//It allows you to write your actions and reducers in a single file.
//Behind the scenes, it uses a library called Immer, which lets you "mutate" your state directly. It handles immutability for you safely
const counterSlice = createSlice({
    name: "counter",
    initialState,

    reducers: {
        increment(state) {
            state.count++
        },
        decrement(state) {
            state.count--
        },
        customAdd(state, actions) {
            // console.log(payload,'payload')
            state.count += actions.payload
        },
        reset(state) {
            state.count = 0
        }
    }
})

export const { increment, decrement, customAdd, reset } = counterSlice.actions
export default counterSlice.reducer
// export  { counterSlice.actions.increment, counterSlice.actions.decrement }