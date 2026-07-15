import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'
import type { AddressStates } from '@/redux/services/account/reqTypes'

export interface AccountSliceStates {
  addressStates: AddressStates
}

export const initialState: AccountSliceStates = {
  addressStates: {
    id:'',
    province: { id: '', title: '' },
    city_id:  { id: '', title: '' },
    postal_code: '',
    address: '',
    title: '',
    latitude: 0,
    longitude: 0
  }
}

export const accountSlice = createSlice({
  name: 'addresses',
  initialState,
  reducers: {
    setAddressStates: (state, action: PayloadAction<AddressStates>) => {
      state.addressStates = action.payload
    },
    setAddressCleanUp: state => {
      state.addressStates = { ...initialState.addressStates }
    }
  }
})

// Action creators are generated for each case reducer function
export const { setAddressStates, setAddressCleanUp } = accountSlice.actions

// selectors
export const selectAccountStates = (state: RootState) => state.accountManager.addressStates

export default accountSlice.reducer
