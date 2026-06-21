import { Transaction, ModelMetric } from './types';

export const modelData: ModelMetric[] = [
  { name: 'Logistic Regression', accuracy: 89.2 },
  { name: 'Random Forest', accuracy: 95.4 },
  { name: 'Neural Networks', accuracy: 96.1 },
  { name: 'XGBoost (Selected)', accuracy: 97.9 },
];

export const recentTransactions: Transaction[] = [
  {
    id: 'TXN-88291A',
    amount: 1160000.00,
    timestamp: '2023-10-27T14:32:01Z',
    type: 'Wire Transfer',
    riskScore: 98.5,
    status: 'Blocked',
    customer: 'Unknown Entity',
    location: 'Offshore',
  },
  {
    id: 'TXN-44910C',
    amount: 100000.00,
    timestamp: '2023-10-27T14:30:12Z',
    type: 'Merchant Payment',
    riskScore: 75.4,
    status: 'Review',
    customer: 'Bob Smith',
    location: 'London, UK',
  },
  {
    id: 'TXN-10928E',
    amount: 4000000.00,
    timestamp: '2023-10-27T14:25:30Z',
    type: 'Crypto Transfer',
    riskScore: 92.1,
    status: 'Blocked',
    customer: 'Anonymous Wallet',
    location: 'Unknown',
  },
  {
    id: 'TXN-39102B',
    amount: 3500.00,
    timestamp: '2023-10-27T14:31:45Z',
    type: 'UPI',
    riskScore: 2.1,
    status: 'Approved',
    customer: 'Alice Johnson',
    location: 'Mumbai, IN',
  },
  {
    id: 'TXN-88219D',
    amount: 75000.00,
    timestamp: '2023-10-27T14:28:55Z',
    type: 'Credit Card',
    riskScore: 4.5,
    status: 'Approved',
    customer: 'Charlie Davis',
    location: 'Austin, US',
  },
];
