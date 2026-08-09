export type FarmStatus = "healthy" | "attention" | "critical";

export interface FarmTwin {
  farmId: string;
  farmerId: string;
  farmerName: string;
  name: string;
  location: { lat: number; lng: number; district: string; state: string };
  areaAcres: number;
  crop: string;
  cropStage: string;
  cropStageProgress: number; // 0-100 within stage
  soil: { type: string; moisture: number; ph: number; nitrogen: number };
  weather: { temperature: number; rainProbability: number; condition: string; humidity: number; windKph: number };
  healthScore: number;
  diseaseRisk: number;
  waterRequirementL: number;
  expectedYieldKg: number;
  expectedHarvestDate: string;
  expectedRevenue: number;
  expectedCost: number;
  baselineProfit: number;
  status: FarmStatus;
  ndviTrend: { date: string; ndvi: number }[];
  soilMoistureTrend: { date: string; moisture: number }[];
  avatarSeed: string;
}

export type ActionType = "IRRIGATION" | "CROP_INSPECTION" | "MARKET" | "PEST" | "HARVEST" | "FINANCE";
export type ActionPriority = "HIGH" | "MEDIUM" | "LOW";

export interface DecisionAction {
  id: string;
  farmId: string;
  type: ActionType;
  priority: ActionPriority;
  action: string;
  reason: string;
  detail?: string;
  metricLabel?: string;
  metricValue?: string;
  done?: boolean;
}

export interface WeatherDay {
  day: string;
  date: string;
  tempHigh: number;
  tempLow: number;
  rainProbability: number;
  condition: "sunny" | "cloudy" | "rainy" | "storm";
}

export interface MarketPricePoint {
  date: string;
  price: number;
  predicted?: boolean;
}

export interface Crop {
  id: string;
  name: string;
  icon: string;
  currentPrice: number;
  unit: string;
  change7d: number;
  demandTrend: "rising" | "stable" | "falling";
  history: MarketPricePoint[];
  forecast: MarketPricePoint[];
}

export interface Buyer {
  id: string;
  name: string;
  type: string;
  location: string;
  distanceKm: number;
  rating: number;
  offerPrice: number;
  crop: string;
  demandKg: number;
  matchScore: number;
  verified: boolean;
}

export interface HarvestBatch {
  id: string;
  farmId: string;
  crop: string;
  quantityKg: number;
  grade: "A" | "B" | "C";
  status: "growing" | "harvested" | "graded" | "stored" | "in-transit" | "delivered";
  harvestDate: string;
  destination?: string;
}

export interface IrrigationEvent {
  id: string;
  farmId: string;
  date: string;
  volumeL: number;
  method: string;
  status: "completed" | "scheduled" | "skipped";
  triggeredBy: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface RiskItem {
  id: string;
  category: "Climate" | "Disease" | "Financial" | "Market";
  level: "low" | "moderate" | "high";
  title: string;
  description: string;
  probability: number;
}
