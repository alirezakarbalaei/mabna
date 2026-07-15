import { apiSlice } from '../apiSlice'
import type { IApiResponseShape } from '../globalApiTypes'
import type { DriverType, IInquiryShipperResponse, IRejectionReasons, IShipperSearchResponse } from './resTypes'

const apiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['ORDERS_LIST', 'POSTAL_CODE', 'SHIPPER_SEARCH']
})

export const grabbersApi = apiWithTag.injectEndpoints({
  endpoints: builder => ({


    getCities: builder.query<IApiResponseShape, { id?: string }>({
      query: ({ id }) => {
        const url = id ? `/core/client-general/cities?id=${id}` : '/core/client-general/cities' // Adjust this URL based on your API design

        return {
          method: 'GET',
          url
        }
      }
    }),

    getSortingList: builder.query<IApiResponseShape, { enum: string }>({
      query: ({ enum: sortingEnum }) => ({
        method: 'GET',
        url: `/core/user/general/sorting-list?enum=${sortingEnum}`
      })
    }),

    getFleetTypes: builder.query<IApiResponseShape, void>({
      query: () => ({
        method: 'GET',
        url: '/core/client-general/fleet-types'
      })
    }),

    getFleetLoaderTypes: builder.query<IApiResponseShape, { id: string }>({
      query: ({ id }) => ({
        method: 'GET',
        url: `/core/client-general/fleet-loader-types?id=${id}`
      })
    }),

    getDriverGroups: builder.query<IApiResponseShape, void>({
      query: () => ({
        method: 'GET',
        url: '/core/user/general/driver-groups'
      })
    }),


    searchShipper: builder.mutation<IApiResponseShape<IShipperSearchResponse[]>, { search: string }>({
      query: ({ search }) => ({
        method: 'POST',
        url: '/core/user/general/search-shipper',
        body: { search }
      }),
      invalidatesTags: ['SHIPPER_SEARCH']
    }),



    calculateBolPrice: builder.mutation<
      IApiResponseShape<any>,
      {
        source_city_id: string
        destination_city_id: string
        fleet_type_id: string
        fleet_loader_type_id: string
        commodity_weight: string
      }
    >({
      query: body => ({
        method: 'POST',
        url: '/core/client-general/pricing',
        body: body
      })
    })
  })
})

export const {
  useGetProvincesQuery,
  useGetCitiesQuery,
  useGetPackingQuery,
  useGetCommoditiesQuery,
  useGetFareTypesQuery,
  useGetSortingTypesQuery,
  useGetSortingListQuery,
  useGetFleetTypesQuery,
  useGetFleetLoaderTypesQuery,
  useGetDriverGroupsQuery,
  useInquiryPostalCodeQuery,
  useSearchShipperMutation,
  useSearchDriverMutation,
  useGetShipperGroupsQuery,
  useGetDocumentTypesQuery,
  useGetInquiryByNationalIdQuery,
  useGetContractsQuery,
  useGetRejectionReasonsQuery,
  useGetInquiryDriverQuery,
  useCalculateBolPriceMutation
} = grabbersApi
