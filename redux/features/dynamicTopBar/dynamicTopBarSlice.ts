import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'

export interface DynamicTopBarStates {
  topBarTitle: string,
  isSupportOpen?:boolean
}

const initialState: DynamicTopBarStates = {
  topBarTitle: '',
  isSupportOpen: false
}

export const dynamicTopBarSlice = createSlice({
  name: 'dynamicTopBar',
  initialState,
  reducers: {
    setTopBarTitle: (state, action: PayloadAction<string>) => {
      state.topBarTitle = action.payload
    },
    setIsSupportOpen: (state, action: PayloadAction<boolean>) => {
      state.isSupportOpen = action.payload
    }

  }
})

// Action creators are generated for each case reducer function
export const { setTopBarTitle, setIsSupportOpen  } = dynamicTopBarSlice.actions

// selectors
export const selectTopBarTitle = (state: RootState) => state.dynamicTopBarManager.topBarTitle

export default dynamicTopBarSlice.reducer
