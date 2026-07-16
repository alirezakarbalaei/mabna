import { fetchBaseQuery } from '@reduxjs/toolkit/query'
import { createApi } from '@reduxjs/toolkit/query/react'

import type { BaseQueryFn, FetchArgs, FetchBaseQueryError, FetchBaseQueryMeta } from '@reduxjs/toolkit/query'

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
})

const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError,
  object,
  FetchBaseQueryMeta
> = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions)

  if (result?.error) {
    const status = (result.error as { originalStatus: number }).originalStatus

    // Handle known status codes
    switch (status) {
      case 401:
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/phone_number'
        }

        break
      case 603:
        // Custom handling for error 603
        console.error('Error 603: Session expired or custom business logic error')

        if (typeof window !== 'undefined') {
          window.location.href = '/auth/phone_number' // or another route, or a modal trigger
        }

        break
      // Add more error codes if needed
    }
  }

  return result
}

export const apiSlice = createApi({
  baseQuery: baseQueryWithAuth,
  refetchOnReconnect: true,
  tagTypes: ['Users'],
  keepUnusedDataFor: 150,
  endpoints: () => ({})
})
