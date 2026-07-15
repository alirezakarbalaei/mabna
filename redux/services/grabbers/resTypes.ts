/* eslint-disable @typescript-eslint/no-unused-vars */
export interface IStatusList {
    enum:string
    title: string
    operation_title: string
  }



interface IFleetType {
  id: string
  cargo_app_id: string | null
  title: string
  image: string | null
  list_order: number
  is_active: boolean
  created_by: string | null
  deleted_at: string | null
  created_at: string | null
  updated_at: string | null
}

interface IFleetLoaderType {
  id: string
  cargo_app_id: string | null
  fleet_type_id: string
  title: string
  list_order: number
  is_active: boolean
  created_by: string | null
  deleted_at: string | null
  created_at: string | null
  updated_at: string | null
  min_weight: number
  max_weight: number
}


export interface IShipperSearchResponse {
  id: string
  first_name: string
  last_name: string
  national_id: string
  mobile: string
}

export interface IInquiryShipperResponse {
  first_name: string
  last_name: string
  is_company: boolean
}


export interface IRejectionReasons {
  id: string
  description: string
  sms_text: string | null
  list_order: number
}




export type DriverType = {
  first_name: string;
  last_name: string;
  fleet_type_id : { id: string; title: string }
    fleet_loader_type_id : { id: string; title: string }
};
