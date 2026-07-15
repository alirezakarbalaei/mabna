import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'
import type { OrdersListFilterParams } from '@/redux/services/assets/reqTypes'

export interface OrdersListSliceStates {
  isFilterOpen: boolean
  isSortOpen: boolean
  filterStates: OrdersListFilterParams
}

export const initialState: OrdersListSliceStates = {
  isFilterOpen: false,
  isSortOpen: false,
  filterStates: {
    page: 1,
    per_page: 7,
    fare_type_id: '',
    sort_by: '',
    commodity_id: { id: '', title: '' },
    packing_type_id: { id: '', title: '' },
    source_city_id: null,
    destination_city_id: null,
    from_weight: '',
    to_weight: '',
    fleet_loader_type_id: { id: '', title: '' },
    loadingProvince: { id: '', title: '' },
    unloadingProvince: { id: '', title: '' }
  }
}

export const ordersListSlice = createSlice({
  name: 'ordersList',
  initialState,
  reducers: {
    setIsFilterOpen: (state, action: PayloadAction<boolean>) => {
      state.isFilterOpen = action.payload
    },
    setIsSortOpen: (state, action: PayloadAction<boolean>) => {
      state.isSortOpen = action.payload
    },
    setFilterStates: (state, action: PayloadAction<OrdersListFilterParams>) => {
      state.filterStates = action.payload
    },
    setFilterCleanUp: state => {
      state.filterStates = { ...initialState.filterStates }
    }
  }
})

// Action creators are generated for each case reducer function
export const { setIsFilterOpen, setIsSortOpen, setFilterStates, setFilterCleanUp } = ordersListSlice.actions

// selectors
export const selectIsFilterOpen = (state: RootState) => state.ordersListManager.isFilterOpen
export const selectIsSortOpen = (state: RootState) => state.ordersListManager.isSortOpen
export const selectOrdersListFilterStates = (state: RootState) => state.ordersListManager.filterStates

export default ordersListSlice.reducer
