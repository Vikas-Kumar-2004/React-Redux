import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {// increment actions
      // Redux Toolkit allows us to write "mutating" logic in reducers. It
      // doesn't actually mutate the state because it uses the Immer library,
      // which detects changes to a "draft state" and produces a brand new
      // immutable state based off those changes
      state.value += 1
    },
    reset: (state) => {// reset actions
      state.value =0;
    },
    decrement: (state) => {// decrement actions
      state.value -= 1
    },
    incrementByAmount: (state, action) => {// incrementByAmount slice
      state.value += Number(action.payload)
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement,reset, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer