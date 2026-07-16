import { apiSlice } from '../apiSlice'
import type { BidAskItem, BidAskListResponse } from './resTypes'
import type { RawApiResponse } from '@/types'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['BIDASKS_LIST']
})

export const bidasksApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({
    getBidAsks: builder.query<BidAskListResponse, void>({
      query: () => ({
        method: 'GET',
        url: '/bidasks'
      }),
      transformResponse: (res: RawApiResponse<BidAskItem>) => {
        return { items: res?.data ?? [] }
      },
      providesTags: ['BIDASKS_LIST']
    })
  })
})

export const { useGetBidAsksQuery } = bidasksApi
