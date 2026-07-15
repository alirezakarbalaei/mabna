import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'

export interface TempStorageState {
  mobile: string
  nationalCode: string
  fleetNumber: string
  devModeOtp: string
}

const initialState: TempStorageState = {
  mobile: '',
  nationalCode: '',
  fleetNumber: '',
  devModeOtp:''
}

export const tempStorageSlice = createSlice({
  name: 'tempStorage',
  initialState,
  reducers: {
    setMobileNumber: (state, action: PayloadAction<string>) => {
      state.mobile = action.payload
    },
    setNationalCode: (state, action: PayloadAction<string>) => {
      state.nationalCode = action.payload
    },
    setFleetNumber: (state, action: PayloadAction<string>) => {
      state.fleetNumber = action.payload
    },
    setDevModeOtp: (state, action: PayloadAction<string>) => {
      state.devModeOtp = action.payload
    },
    setClearDevModeOtp:(state) => {
      state.devModeOtp = ''
    }
  }
})

// Action creators are generated for each case reducer function
export const { setMobileNumber, setNationalCode, setFleetNumber, setDevModeOtp, setClearDevModeOtp } = tempStorageSlice.actions

// selectors
export const selectedMobile = (state: RootState) => state.tempStorageManager.mobile
export const selectNationalCode = (state: RootState) => state.tempStorageManager.nationalCode
export const selectFleetNumber = (state: RootState) => state.tempStorageManager.fleetNumber
export const selectDevModeOtp = (state: RootState) => state.tempStorageManager.devModeOtp

export default tempStorageSlice.reducer
