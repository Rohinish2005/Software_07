export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  location: string;
  totalLand: number;
  primaryCrops: string[];
}

export interface LoanRequest {
  id?: string;
  userId: string;
  amount: number;
  purpose: string;
  status: 'pending' | 'approved' | 'rejected';
  repaymentTerm: number; // months
  createdAt: number;
}

export interface DriverProfile {
  id: string;
  name: string;
  vehicleType: string;
  vehicleNumber: string;
  rating: number;
  phone: string;
  currentLocation: string;
  isAvailable: boolean;
}

export interface CropInput {
  cropName: string;
  landArea: number;
  plantingDate: string;
  soilType: string;
}

export interface Recommendation {
  idealCrops: string[];
  rationale: string;
  potentialYield: string;
  estimatedRevenue: string;
}

export interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  rainfall: number;
}

export interface MarketPrice {
  crop: string;
  currentPrice: number;
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

export interface PestReport {
  pestName: string;
  severity: 'low' | 'medium' | 'high';
  recommendedAction: string;
  imageUrl?: string;
}
