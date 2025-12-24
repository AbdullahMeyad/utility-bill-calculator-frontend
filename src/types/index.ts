export interface Config {
  id: number;
  ratePerUnit: number;
  vatPercentage: number;
  serviceCharge: number;
  createdAt: string;
}

export interface CalculateRequest {
  units: number;
}

export interface CalculationResult {
  units: number;
  ratePerUnit: number;
  subtotal: number;
  vatPercentage: number;
  vatAmount: number;
  serviceCharge: number;
  total: number;
}

export interface UpdateConfigRequest {
  ratePerUnit: number;
  vatPercentage: number;
  serviceCharge: number;
}
