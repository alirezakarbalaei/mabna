export type OrdersListFilterParams = {
  page?: number
  per_page?: number
  sort_by: string
  fare_type_id: string
  commodity_id: { id: string, title: string }
  packing_type_id: { id: string, title: string }
  loadingProvince: { id: string, title: string }
  source_city_id: {id:string, title:string} | null
  unloadingProvince: { id: string, title: string }
  destination_city_id: {id:string, title:string} | null
  from_weight: string
  to_weight: string
  fleet_loader_type_id:{ id: string, title: string } | null
};

export type RatingRequest = {
  id: string
  stars: number | 0
  description: string
}

export type TenderRequest = {
  id: string
  suggested_tender_fare: string
}



export type MyOrdersListFilterParams = {
  page?: number
  per_page?: number
  status_enum: 'IN_PROGRESS' | 'FINISHED' | 'CANCELED'
}


export enum MyOrdesTabEnum {
  IN_PROGRESS = 'IN_PROGRESS',
  FINISHED = 'FINISHED',
  CANCELED = 'CANCELED'
}
