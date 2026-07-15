import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'
import type { OrdersListFilterParams } from '@/redux/services/assets/reqTypes'
import type { TicketsListFilterParams } from '@/redux/services/support/reqTypes'

export interface TicketsListSliceStates {
  filterStates: TicketsListFilterParams
}

export const initialState: TicketsListSliceStates = {
  filterStates: {
    page: 1,
    per_page: 7,
  }
}

export const supportSlice = createSlice({
  name: 'support',
  initialState,
  reducers: {
    setFilterStates: (state, action: PayloadAction<OrdersListFilterParams>) => {
      state.filterStates = action.payload
    },
    setFilterCleanUp: state => {
      state.filterStates = { ...initialState.filterStates }
    }
  }
})

// Action creators are generated for each case reducer function
export const { setFilterStates, setFilterCleanUp } = supportSlice.actions

// selectors
export const selectTicketsListFilterStates = (state: RootState) => state.supportManager.filterStates

export default supportSlice.reducer
