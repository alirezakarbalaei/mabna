import { apiSlice } from '../apiSlice'
import type { TradeItem, TradeListResponse } from './resTypes'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['TRADES_LIST']
})

export const tradesApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({
    getTrades: builder.query<TradeListResponse, void>({
      query: () => ({
        method: 'GET',
        url: '/trades'
      }),
      transformResponse: (res: { data: TradeItem[] }) => {
        return { items: res?.data ?? [] }
      },
      providesTags: ['TRADES_LIST']
    })
  })
})

export const { useGetTradesQuery } = tradesApi
