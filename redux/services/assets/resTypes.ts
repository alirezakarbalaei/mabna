import type { IPAGINATION } from '../globalApiTypes'
import type { FareType } from './types'

export interface IStatusList {
  enum: string
  title: string
  operation_title: string
}

export type AssetItem = {
  id: string
  entity: {
    id: string
    meta: {
      type: string
    }
  }
  type: string
  value: {
    title: string
    short_title: string
    trade_symbol: string
    english_trade_symbol: string
    english_title?: string
    english_short_title?: string
  }
  meta: {
    version: number
    state: string
    insert_date_time: string
    update_date_time: string
    type: string
  }
}

export type AssetListResponse = {
  items: AssetItem[]
}

export type OrderItemResponse = {
  items: OrderItem[]
  pagination: IPAGINATION
}

export type MyOrderItemResponse = {
  items: MyOrderItem[]
  pagination: IPAGINATION
}

type Coordinate = {
  latitude: number
  longitude: number
}

type PackingType = {
  id: string
  title: string
}

type CommodityDimensions = {
  length: number
  width: number
  height: number
}

export type Shipment = {
  id: string
  packing_count: number
  packing_type: PackingType
  commodity_dimensions: CommodityDimensions
  commodity_value: number
  total_fare: number
  net_fare: number
  consignor_first_name: string
  consignor_last_name: string
  consignor_mobile: string
  consignee_first_name: string
  consignee_last_name: string
  consignee_mobile: string
  consignor_national_id: string
  consignee_national_id: string
  loading_date: number
  discharge_date: number
  loading_time_from: number
  loading_time_to: number
  discharge_time_from: number
  discharge_time_to: number
}

export type StatusData = {
  state: 'PERV' | 'ACTIVE' | 'SUBSEQUENT'
  status_title: string
  status_group: string
  status_enum: string
  order_status_code: number
}

export type FareTypeEnum = 'POSTPAID' | 'PREPAID' | 'PAYMENT_UPON_DELIVERY'

type History = {
  status_data: StatusData
  action_taken_at: number
}

type Shipper = {
  id: string
  first_name: string
  last_name: string
  national_id: string
  mobile: string
  image_url: string | null
}

type FleetType = {
  id: string
  title: string
}

export type OrderItem = {
  id: string
  shipments: Shipment[]
  history: History[]
  order_number: string
  bol_number: string
  bol_draft_number: string
  type: string
  shipper: Shipper
  fleet_type: FleetType
  fleet_loader_type: FleetType
  price: number
  has_pending_request: boolean
  source_city: string
  destination_city: string
  loading_address: string
  discharge_address: string
  loading_coordinates: Coordinate
  discharge_coordinates: Coordinate
  distance: number
  commodity_title: string
  commodity_weight: number
  commodity_description: string
  company_commission: number
  fare_type_id: string
  fare_type_title: string
  fare_type_enum: FareTypeEnum
  suggested_shipping_fare: number
  minimum_tender_cost: number
  tender_description: string
  tender_expire_date: number
  status_data: StatusData
  payment_status: string
  driver_reserve_maxed_out: boolean
  order_reserve_maxed_out: boolean
  tender_reserve_maxed_out: boolean
  is_tender: boolean
  tender_request_is_sent: boolean
  suggested_tender_fare: number
  is_rated: boolean
  stars: number
  rating_description: string | null
  is_active: boolean
  created_by: string | null
  view_count: number
  created_at: number
  insurance_cost: number
}

export type MyOrderItem = {
  id: string
  type: string
  source_city: string
  destination_city: string
  commodity_title: string
  payment_status: 'UNPAID' | 'PAID'
  fare_type: FareType
  fare_type_title: string
  status_data: StatusData
  is_tender: boolean
  has_pending_request: boolean
  suggested_tender_fare: number
  order_number: string
  price: number
  created_at: number
}
