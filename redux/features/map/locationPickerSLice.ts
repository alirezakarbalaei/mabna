import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store'



interface ICoords {
    origin: { lat: number, lng: number },
    destination: { lat: number, lng: number }
    sourceProvince:string | null
    destinationProvince:string | null
}


const initialState: ICoords = {
  origin: { lat: 35.6892, lng: 51.389 },
  destination: { lat: 35.6892, lng: 51.389 },
  sourceProvince:'',
  destinationProvince:''
}

export const locationPickerSlice = createSlice({
  name: 'locationPicker',
  initialState,
  reducers: {
    setCoords: (state, action: PayloadAction<ICoords>) => {
      state.origin = action.payload.origin;
      state.destination = action.payload.destination;
      state.sourceProvince = action.payload.sourceProvince;
      state.destinationProvince = action.payload.destinationProvince;
    }
  },
})

// Action creators are generated for each case reducer function
export const { setCoords } = locationPickerSlice.actions

// selectors
export const selectedCoords = (state: RootState ) => state.locationPickerManager;

export default locationPickerSlice.reducer
