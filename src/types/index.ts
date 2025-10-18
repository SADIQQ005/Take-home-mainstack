// API Response Types
export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar?: string;
  initials?: string;
}

export interface Wallet {
  balance: number;
  total_payout: number;
  total_revenue: number;
  pending_payout: number;
  ledger_balance: number;
}

export interface Transaction {
  id: string; // maps from payment_reference
  amount: number;
  date: string;
  status: "successful" | "pending" | "failed";
  type: string;
  title: string; // derived from metadata.product_name
  name: string; // derived from metadata.name
  description: string; // derived from metadata.name or metadata.type
  icon?: string; // optional — you can map this later depending on type
}


export interface TransactionFilters {
  startDate?: string;
  endDate?: string;
  transactionTypes?: string[];
  status?: string[];
}

export interface ChartDataPoint {
  date: string;
  value: number;
}
