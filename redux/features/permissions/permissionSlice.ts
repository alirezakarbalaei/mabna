import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit'

import type { RootState } from '@/redux/store';

export type PermissionDrawerKey = 'location' | 'notification'

interface PermissionDrawerState {
  openDrawers: Record<PermissionDrawerKey, boolean>
}

const initialState: PermissionDrawerState = {
  openDrawers: {
    location: false,
    notification: false
  }
}

const permissionDrawerSlice = createSlice({
  name: 'permissionDrawer',
  initialState,
  reducers: {
    openDrawer: (state, action: PayloadAction<PermissionDrawerKey>) => {
      state.openDrawers[action.payload] = true
    },
    closeDrawer: (state, action: PayloadAction<PermissionDrawerKey>) => {
      state.openDrawers[action.payload] = false
    },
    toggleDrawer: (state, action: PayloadAction<PermissionDrawerKey>) => {
      state.openDrawers[action.payload] = !state.openDrawers[action.payload]
    },
    resetDrawers: (state) => {
      for (const key in state.openDrawers) {
        state.openDrawers[key as PermissionDrawerKey] = false
      }
    }
  }
})

export const {
  openDrawer,
  closeDrawer,
  toggleDrawer,
  resetDrawers
} = permissionDrawerSlice.actions

export const selectNotificationCurrentState = (state: RootState) => state.permissionDrawer.openDrawers.notification


export default permissionDrawerSlice.reducer
