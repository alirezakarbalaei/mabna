import { apiSlice } from '../apiSlice'
import type { CurrencyItem, CurrencyListResponse } from './resTypes'
import type { RawApiResponse } from '@/types'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['CURRENCIES_LIST']
})

export const currenciesApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({
    getCurrencies: builder.query<CurrencyListResponse, void>({
      query: () => ({
        method: 'GET',
        url: '/assets'
      }),
      transformResponse: (res: RawApiResponse<CurrencyItem>) => {
        return { items: res?.data ?? [] }
      },
      providesTags: ['CURRENCIES_LIST']
    }),

    getCurrencyDetail: builder.query<CurrencyItem, { id: string }>({
      query: ({ id }) => ({
        method: 'GET',
        url: `/assets/${id}`
      }),
      transformResponse: (res: { data: CurrencyItem | CurrencyItem[] }) => {
        const d = res?.data
        if (Array.isArray(d)) return d[0] ?? undefined
        return d
      }
    })
  })
})

export const {
  useGetCurrenciesQuery,
  useGetCurrencyDetailQuery
} = currenciesApi
