export interface IApiResponseShape<T = string | object | null> {
  error: { general: string } | null
  result: T
  status_code: number
}

export interface IPAGINATION {
  total: number
  per_page: number
  current_page: number
  last_page: number
  next_page_url: string
  prev_page_url: string
}

export type Nullable<T> = T | null
