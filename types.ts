
export interface ScenarioResult {
  label: string;
  netProfit: number;
  roas: number;
  sales: number;
  cpa: number;
  breakEvenSales: number;
  dailyNetProfit?: number;
}

export interface CalculationResults {
  realistic: ScenarioResult;
  pessimistic: ScenarioResult;
  optimistic: ScenarioResult;
}
