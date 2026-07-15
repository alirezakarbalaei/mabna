import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'

export interface PaymentListSliceStates {
  isFilterOpen: boolean
  isSortOpen: boolean
  activePaymentsFilterStates: { page: number; per_page: number }
  paymentsFilterStates: { page: number; per_page: number }
}

export const initialState: PaymentListSliceStates = {
  isFilterOpen: false,
  isSortOpen: false,
  activePaymentsFilterStates: {
    page: 1,
    per_page: 7
  },
  paymentsFilterStates: {
    page: 1,
    per_page: 7
  }
}

export const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setPaymentsFilterStates: (state, action: PayloadAction<{ page: number; per_page: number }>) => {
      state.activePaymentsFilterStates = action.payload
    },
    setPaymentsFilterCleanUp: state => {
      state.activePaymentsFilterStates = { ...initialState.activePaymentsFilterStates }
    },

    setActivePaymentsFilterStates: (state, action: PayloadAction<{ page: number; per_page: number }>) => {
      state.activePaymentsFilterStates = action.payload
    },
    setActivePaymentsFilterCleanUp: state => {
      state.activePaymentsFilterStates = { ...initialState.activePaymentsFilterStates }
    }
  }
})

// Action creators are generated for each case reducer function
export const {setPaymentsFilterStates, setPaymentsFilterCleanUp , setActivePaymentsFilterStates, setActivePaymentsFilterCleanUp } = financeSlice.actions

// selectors
export const selectIsFilterOpen = (state: RootState) => state.financeManager.isFilterOpen
export const selectIsSortOpen = (state: RootState) => state.financeManager.isSortOpen
export const selectActivePaymentsFilterStates = (state: RootState) => state.financeManager.activePaymentsFilterStates
export const selectPaymentsFilterStates = (state: RootState) => state.financeManager.paymentsFilterStates

export default financeSlice.reducer
