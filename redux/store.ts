import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import ordersListReducer from './features/orders/ordersListSlice'
import { apiSlice } from './services/apiSlice'


export const store = configureStore({
  reducer: {
    ordersListManager: ordersListReducer ,
    [apiSlice.reducerPath]: apiSlice.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false }).concat([
      apiSlice.middleware
    ])
})

setupListeners(store.dispatch)

export type AppStore = typeof store
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
