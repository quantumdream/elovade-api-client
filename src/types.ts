export type FindConsumptionsQuery = {
  per_page?: number;
  page?: number;
  date: string;
};

export type FindConsumptionsResponse = {
  data: Consumption[];
};

export type Consumption = {
  acct_num: number;
  acct_name: string;
  is_trial: number;
  trial_expires_at: string;
  tenant: Tenant;
  utilization_num: number;
  acct_plan_num: number;
  start_time: string;
  end_time: string;
  create_time: string;
  raw_storage_size_bytes: number;
  padded_storage_size_bytes: number;
  metadata_storage_size_bytes: number;
  deleted_storage_size_bytes: number;
  orphaned_storage_size_bytes: number;
  min_storage_charge_bytes: number;
  delete_bytes: number;
  active_storage_tbytes: string;
  deleted_storage_tbytes: string;
  total_storage_tbytes: string;
  purchased_storage_tbytes: string;
};

export type Tenant = {
  id: string;
  parent: {
    id: string;
    parent: {
      id: string;
      parent: {
        id: string;
        partner: boolean;
        name: string;
        customer_number: string;
        tenant_foreign_id: null;
      };
      partner: boolean;
      name: string;
      customer_number: string;
      tenant_foreign_id: null;
    };
    partner: boolean;
    name: string;
    customer_number: string;
    tenant_foreign_id: string;
  };
  partner: boolean;
  name: string;
  customer_number: string;
  tenant_foreign_id: null;
};
