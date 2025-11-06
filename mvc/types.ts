export interface Manufacturer {
  id: number;
  name: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface Model {
  id: number;
  manufacturer_id: number;
  name: string;
  release_year?: number;
  description?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface OSType {
  id: number;
  name: string;
  platform?: string;
  created_at?: Date;
}

export interface Smartphone {
  id: number;
  model_id: number;
  imei: string;
  data_memory_gb: number;
  manufacture_year: number;
  os_type_id: number;
  os_version: string;
  body_color: string;
  price: number;
  created_at?: Date;
  updated_at?: Date;
}

export interface SmartphoneInput {
  model_id: number;
  imei: string;
  data_memory_gb: number;
  manufacture_year: number;
  os_type_id: number;
  os_version: string;
  body_color: string;
  price: number;
}

export interface SmartphoneResponse {
  id: number;
  manufacturer: string;
  model: string;
  imei: string;
  data_memory_gb: number;
  manufacture_year: number;
  os_type: string;
  os_version: string;
  body_color: string;
  price: number;
  created_at: Date;
}

export interface ErrorResponse {
  error: string;
  message: string;
  details?: any;
}

