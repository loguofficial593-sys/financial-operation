export interface Transaction {
  id: string;
  amount: number;
  timestamp: string;
  type: string;
  riskScore: number;
  status: 'Approved' | 'Blocked' | 'Review';
  customer: string;
  location: string;
}

export interface ModelMetric {
  name: string;
  accuracy: number;
}
