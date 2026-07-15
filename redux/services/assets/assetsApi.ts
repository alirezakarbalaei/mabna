import { apiSlice } from '../apiSlice'
import type { AssetItem, AssetListResponse, MyOrderItemResponse, OrderItemResponse } from './resTypes'
import type { IApiResponseShape } from '../globalApiTypes'
import type { MyOrdersListFilterParams, OrdersListFilterParams, RatingRequest, TenderRequest } from './reqTypes'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['ORDERS_LIST', 'MY_ORDERS_LIST', 'ORDER_DETAILS', 'ASSETS_LIST']
})

export const assetsApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({
    getAssets: builder.query<AssetListResponse, void>({
      query: () => ({
        method: 'GET',
        url: '/assets'
      }),
      transformResponse: (res: { data: AssetItem[] }) => {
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
    }),

    getOrders: builder.infiniteQuery<OrderItemResponse, OrdersListFilterParams, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        maxPages: 7,
        getNextPageParam: (lastPage, allPages, lastPageParam) => {
          if (lastPage?.pagination?.current_page < lastPage?.pagination?.last_page) {
            return lastPageParam + 1
          }

          return undefined
        },
        getPreviousPageParam: (firstPage, allPages, firstPageParam) => {
          return firstPageParam > 1 ? firstPageParam - 1 : undefined
        }
      },
      query: ({ queryArg, pageParam }) => {
        const {
          source_city_id,
          destination_city_id,
          sort_by,
          commodity_id,
          fare_type_id,
          packing_type_id,
          from_weight,
          to_weight,
          fleet_loader_type_id
        } = queryArg

        return {
          method: 'GET',
          url: `/core/driver/orders?page=${pageParam}&per_page=${queryArg?.per_page}&sort_by=${sort_by || ''}&commodity_id=${commodity_id?.id || ''}&fleet_loader_type_id=${fleet_loader_type_id?.id || ''}&fare_type_id=${fare_type_id || ''}&packing_type_id=${packing_type_id.id || ''}&source_city_id=${source_city_id?.id || ''}&destination_city_id=${destination_city_id?.id || ''}&from_weight=${from_weight || ''}&to_weight=${to_weight || ''}`
        }
      },
      transformResponse: (res: IApiResponseShape<OrderItemResponse>) => {
        return {
          items: res?.result?.items,
          pagination: res?.result?.pagination
        }
      },
      providesTags: ['ORDERS_LIST'],
      serializeQueryArgs: ({ queryArgs }) => {
        return queryArgs
      }
    }),

    getOrderDetails: builder.query<IApiResponseShape<any>, { id: string }>({
      query: ({ id }) => ({
        method: 'GET',
        url: `/core/driver/orders/detail?id=${id}`
      }),
      providesTags: ['ORDERS_LIST', 'ORDER_DETAILS']
    }),

    getMyOrders: builder.infiniteQuery<MyOrderItemResponse, MyOrdersListFilterParams, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        maxPages: 7,
        getNextPageParam: (lastPage, allPages, lastPageParam) => {
          if (lastPage.pagination.current_page < lastPage.pagination.last_page) {
            return lastPageParam + 1
          }

          return undefined
        },
        getPreviousPageParam: (firstPage, allPages, firstPageParam) => {
          return firstPageParam > 1 ? firstPageParam - 1 : undefined
        }
      },
      query: ({ queryArg, pageParam }) => {
        const { status_enum } = queryArg

        return {
          method: 'GET',
          url: `/core/driver/orders/my-orders?page=${pageParam}&per_page=${10}&status_enum=${status_enum}`
        }
      },
      transformResponse: (res: IApiResponseShape<MyOrderItemResponse>) => {
        return {
          items: res?.result?.items,
          pagination: res?.result?.pagination
        }
      },
      serializeQueryArgs: ({ queryArgs }) => {
        return queryArgs
      },
      providesTags: ['MY_ORDERS_LIST', 'ORDER_DETAILS']
    }),

    reserveOrder: builder.mutation<IApiResponseShape<any>, any>({
      query: body => ({
        method: 'POST',
        url: '/core/driver/orders/reserve',
        body: body
      })
    }),

    updateOrderStatus: builder.mutation<
      IApiResponseShape<any>,
      { id: string; status_enum: string; action_taken_at: number }
    >({
      query: body => ({
        method: 'POST',
        url: '/core/driver/orders/update-status',
        body: body
      })
    }),

    rateToOrder: builder.mutation<IApiResponseShape<RatingRequest>, { id: string; stars: number; description: string }>(
      {
        query: body => ({
          method: 'POST',
          url: '/core/driver/orders/rating',
          body: body
        })
      }
    ),

    getDocumentList: builder.query<IApiResponseShape<any>, { id: string }>({
      query: ({ id }) => ({
        method: 'GET',
        url: `/core/driver/orders/document-list?id=${id}`
      }),
      providesTags: ['ORDER_DETAILS']
    }),

    submitTender: builder.mutation<IApiResponseShape<TenderRequest>, { id: string; suggested_tender_fare: string }>({
      query: body => ({
        method: 'POST',
        url: '/core/driver/orders/submit-tender',
        body: body
      }),
      invalidatesTags: (result, error, arg) => [{ type: 'ORDER_DETAILS', id: arg.id }]
    }),

    cancelTender: builder.mutation<IApiResponseShape<TenderRequest>, { id: string }>({
      query: body => ({
        method: 'POST',
        url: '/core/driver/orders/cancel-tender',
        body: body
      }),
      invalidatesTags: (result, error, arg) => [{ type: 'ORDER_DETAILS', id: arg.id }]
    })
  })
})

export const {
  useGetAssetsQuery,
  useGetAssetDetailQuery,
  useGetOrdersInfiniteQuery,
  useGetOrderDetailsQuery,
  useGetMyOrdersInfiniteQuery,
  useReserveOrderMutation,
  useUpdateOrderStatusMutation,
  useRateToOrderMutation,
  useGetDocumentListQuery,
  useSubmitTenderMutation,
  useCancelTenderMutation
} = assetsApi
