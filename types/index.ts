export type EntityRef = {
  id: string;
  meta: { type: string };
};

export type ItemMeta = {
  version: number;
  state: string;
  insert_date_time: string;
  update_date_time: string;
  type: string;
};

export type ListResponse<T> = {
  items: T[];
};

export type RawApiResponse<T> = {
  data: T[];
};

