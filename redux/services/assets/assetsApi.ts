import { apiSlice } from '../apiSlice'
import type { AssetItem, AssetListResponse } from './resTypes'
import type { RawApiResponse } from '@/types'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['ASSETS_LIST']
})

export const assetsApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({
    getAssets: builder.query<AssetListResponse, void>({
      query: () => ({
        method: 'GET',
        url: '/assets'
      }),
      transformResponse: (res: RawApiResponse<AssetItem>) => {
        return { items: res?.data ?? [] }
      },
      providesTags: ['ASSETS_LIST']
    }),

    getAssetDetail: builder.query<AssetItem, { id: string }>({
      query: ({ id }) => ({
        method: 'GET',
        url: `/assets/${id}`
      }),
      transformResponse: (res: { data: AssetItem | AssetItem[] }) => {
        const d = res?.data
        if (Array.isArray(d)) return d[0] ?? undefined
        return d
      }
    })
  })
})

export const {
  useGetAssetsQuery,
  useGetAssetDetailQuery
} = assetsApi
