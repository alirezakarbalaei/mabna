import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'

export type ObjectInputData = {
  id: string
  title: string
}
export interface BolListSliceStates {
  bolFormStep: string
  bolFormData: {
    loading_postal_code: string
    discharge_postal_code: string
    loading_address: string
    discharge_address: string
    consignor_national_id: string
    consignor_first_name: string
    consignor_last_name: string
    consignee_national_id: string
    consignee_first_name: string
    consignee_last_name: string
    source_city_id: ObjectInputData
    destination_city_id: ObjectInputData
    discharge_favourite_address: boolean
    loading_favourite_address: boolean
    commodity_id: ObjectInputData
    commodity_weight: string
    commodity_value: string
    commodity_description: string
    suggested_shipping_fare: string
    loadingProvince: ObjectInputData
    dischargeProvince: ObjectInputData
  }
  filterStates: { page: number; per_page: number }
}

export const initialState: BolListSliceStates = {
  bolFormStep:'1',
  bolFormData: {
    loading_postal_code: '',
    discharge_postal_code: '',
    loading_address: '',
    discharge_address: '',
    consignor_national_id: '',
    consignor_first_name: '',
    consignor_last_name: '',
    consignee_national_id: '',
    consignee_first_name: '',
    consignee_last_name: '',
    source_city_id: { id: '', title: ',' },
    destination_city_id: { id: '', title: ',' },
    discharge_favourite_address: false,
    loading_favourite_address: false,
    commodity_id: { id: '', title: ',' },
    commodity_weight: '',
    commodity_value: '',
    commodity_description: '',
    suggested_shipping_fare: '' ,
    loadingProvince: { id: '', title: ',' },
    dischargeProvince: { id: '', title: ',' }
  },
  filterStates: {
    page: 1,
    per_page: 7
  }
}

export const bolListSlice = createSlice({
  name: 'ordersList',
  initialState,
  reducers: {
    setBolFormStep: (state, action: PayloadAction<string>) => {
      state.bolFormStep = action.payload
    },
    setBolTempDataCleanUp: state => {
      state.filterStates = { ...initialState.filterStates }
    },
    setBolTempData: (state, action: PayloadAction<BolListSliceStates['bolFormData']>) => {
      state.bolFormData = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { setBolFormStep, setBolTempData ,setBolTempDataCleanUp } = bolListSlice.actions

// selectors
export const selectBolFormStep = (state: RootState) => state.bolListManager.bolFormStep
export const selectIsFilterOpen = (state: RootState) => state.bolListManager.bolFormData
export const selectBolListFilterStates = (state: RootState) => state.bolListManager.filterStates

export default bolListSlice.reducer
