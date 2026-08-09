import type {
  FarmTwin,
  DecisionAction,
  WeatherDay,
  Crop,
  Buyer,
  HarvestBatch,
  IrrigationEvent,
  RiskItem,
  FarmStatus,
} from "./types";

// Deterministic PRNG so server/client render identically (no Date.now/Math.random drift)
function seededRandom(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function trend(seed: string, days: number, base: number, amplitude: number, drift = 0) {
  const rand = seededRandom(seed);
  const out: { date: string; value: number }[] = [];
  let v = base;
  const today = new Date("2026-08-09");
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    v += (rand() - 0.5) * amplitude + drift;
    out.push({ date: d.toISOString().slice(0, 10), value: Math.round(v * 100) / 100 });
  }
  return out;
}

export const CROP_ICONS: Record<string, string> = {
  tomato: "🍅",
  rice: "🌾",
  cotton: "☁️",
  chilli: "🌶️",
  banana: "🍌",
  maize: "🌽",
  sugarcane: "🎋",
  groundnut: "🥜",
};

function statusFromScore(score: number, disease: number): FarmStatus {
  if (score < 55 || disease > 55) return "critical";
  if (score < 78 || disease > 30) return "attention";
  return "healthy";
}

const FARM_SEEDS: Array<{
  farmId: string;
  farmerName: string;
  name: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  crop: string;
  cropStage: string;
  stageProgress: number;
  area: number;
  health: number;
  disease: number;
  moisture: number;
}> = [
  { farmId: "TN-00124", farmerName: "Murugan S.", name: "Murugan's Tomato Farm", district: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558, crop: "tomato", cropStage: "Flowering", stageProgress: 62, area: 4.2, health: 87, disease: 12, moisture: 31 },
  { farmId: "TN-00187", farmerName: "Lakshmi R.", name: "Lakshmi Paddy Fields", district: "Thanjavur", state: "Tamil Nadu", lat: 10.787, lng: 79.1378, crop: "rice", cropStage: "Tillering", stageProgress: 40, area: 6.8, health: 91, disease: 8, moisture: 68 },
  { farmId: "TN-00212", farmerName: "Karthik V.", name: "Karthik Chilli Estate", district: "Madurai", state: "Tamil Nadu", lat: 9.9252, lng: 78.1198, crop: "chilli", cropStage: "Fruiting", stageProgress: 55, area: 3.1, health: 58, disease: 46, moisture: 22 },
  { farmId: "KA-00098", farmerName: "Anitha K.", name: "Anitha's Cotton Field", district: "Belagavi", state: "Karnataka", lat: 15.8497, lng: 74.4977, crop: "cotton", cropStage: "Boll development", stageProgress: 70, area: 8.5, health: 74, disease: 28, moisture: 26 },
  { farmId: "KA-00145", farmerName: "Suresh P.", name: "Suresh Maize Farm", district: "Mysuru", state: "Karnataka", lat: 12.2958, lng: 76.6394, crop: "maize", cropStage: "Vegetative", stageProgress: 33, area: 5.4, health: 82, disease: 15, moisture: 45 },
  { farmId: "KA-00071", farmerName: "Divya N.", name: "Divya Groundnut Plot", district: "Tumakuru", state: "Karnataka", lat: 13.3379, lng: 77.1173, crop: "groundnut", cropStage: "Pegging", stageProgress: 48, area: 2.9, health: 39, disease: 62, moisture: 18 },
  { farmId: "AP-00033", farmerName: "Ramesh B.", name: "Ramesh Banana Grove", district: "Guntur", state: "Andhra Pradesh", lat: 16.3067, lng: 80.4365, crop: "banana", cropStage: "Bunch formation", stageProgress: 80, area: 3.6, health: 93, disease: 6, moisture: 52 },
  { farmId: "AP-00061", farmerName: "Sujatha M.", name: "Sujatha Sugarcane Farm", district: "Vizianagaram", state: "Andhra Pradesh", lat: 18.1067, lng: 83.3956, crop: "sugarcane", cropStage: "Grand growth", stageProgress: 58, area: 7.2, health: 85, disease: 10, moisture: 60 },
  { farmId: "AP-00089", farmerName: "Naveen T.", name: "Naveen Rice Terrace", district: "Krishna", state: "Andhra Pradesh", lat: 16.6108, lng: 80.7214, crop: "rice", cropStage: "Panicle initiation", stageProgress: 66, area: 4.9, health: 71, disease: 24, moisture: 64 },
  { farmId: "TN-00256", farmerName: "Priya D.", name: "Priya's Tomato Nursery", district: "Salem", state: "Tamil Nadu", lat: 11.6643, lng: 78.146, crop: "tomato", cropStage: "Seedling", stageProgress: 20, area: 1.8, health: 95, disease: 4, moisture: 55 },
];

export const FARMS: FarmTwin[] = FARM_SEEDS.map((f) => {
  const ndvi = trend(f.farmId + "-ndvi", 30, 0.72 - f.disease / 400, 0.03, f.health > 80 ? 0.002 : -0.004);
  const moist = trend(f.farmId + "-moist", 14, f.moisture, 6);
  const status = statusFromScore(f.health, f.disease);
  const expectedYieldKg = Math.round(f.area * (1400 + f.health * 8));
  const pricePerKg = { tomato: 28, rice: 32, chilli: 140, cotton: 62, maize: 22, groundnut: 78, banana: 18, sugarcane: 3.4 }[f.crop] ?? 30;
  const expectedRevenue = Math.round(expectedYieldKg * pricePerKg);
  const expectedCost = Math.round(expectedRevenue * (0.42 + (100 - f.health) / 400));
  const baselineProfit = Math.round((expectedRevenue - expectedCost) * 0.79);

  return {
    farmId: f.farmId,
    farmerId: "F-" + f.farmId.split("-")[1],
    farmerName: f.farmerName,
    name: f.name,
    location: { lat: f.lat, lng: f.lng, district: f.district, state: f.state },
    areaAcres: f.area,
    crop: f.crop,
    cropStage: f.cropStage,
    cropStageProgress: f.stageProgress,
    soil: {
      type: ["Loamy", "Clay loam", "Sandy loam", "Red soil"][Math.floor(seededRandom(f.farmId + "soil")() * 4)],
      moisture: f.moisture,
      ph: Math.round((6.2 + seededRandom(f.farmId + "ph")() * 1.1) * 10) / 10,
      nitrogen: Math.round(180 + seededRandom(f.farmId + "n")() * 120),
    },
    weather: {
      temperature: Math.round(27 + seededRandom(f.farmId + "temp")() * 8),
      rainProbability: Math.round(seededRandom(f.farmId + "rain")() * 90),
      condition: ["Partly cloudy", "Clear", "Rain likely", "Humid"][Math.floor(seededRandom(f.farmId + "cond")() * 4)],
      humidity: Math.round(50 + seededRandom(f.farmId + "hum")() * 35),
      windKph: Math.round(6 + seededRandom(f.farmId + "wind")() * 14),
    },
    healthScore: f.health,
    diseaseRisk: f.disease,
    waterRequirementL: Math.round(f.area * 800 + seededRandom(f.farmId + "water")() * 400),
    expectedYieldKg,
    expectedHarvestDate: new Date(2026, 8, 2 + Math.floor(seededRandom(f.farmId + "harvest")() * 40)).toISOString().slice(0, 10),
    expectedRevenue,
    expectedCost,
    baselineProfit,
    status,
    ndviTrend: ndvi.map((d) => ({ date: d.date, ndvi: Math.max(0.1, Math.min(0.95, d.value)) })),
    soilMoistureTrend: moist.map((d) => ({ date: d.date, moisture: Math.max(5, Math.min(95, d.value)) })),
    avatarSeed: f.farmId,
  };
});

export const FEATURED_FARM = FARMS[0];

export function getFarm(farmId: string) {
  return FARMS.find((f) => f.farmId === farmId);
}

export const DECISION_ACTIONS: DecisionAction[] = [
  {
    id: "act-1",
    farmId: "TN-00124",
    type: "IRRIGATION",
    priority: "HIGH",
    action: "Delay irrigation by 18 hours",
    reason: "72% rain probability in the next 12 hours",
    detail: "Soil moisture is at 31%, sufficient until tomorrow morning. Delaying avoids waterlogging the flowering stage.",
    metricLabel: "Water saved",
    metricValue: "900 L",
  },
  {
    id: "act-2",
    farmId: "TN-00124",
    type: "CROP_INSPECTION",
    priority: "MEDIUM",
    action: "Inspect north-east block",
    reason: "NDVI dropped 6% over the last 5 days in this block",
    detail: "Localized decline suggests early nutrient stress or minor pest pressure — not yet farm-wide.",
    metricLabel: "NDVI change",
    metricValue: "-6%",
  },
  {
    id: "act-3",
    farmId: "TN-00124",
    type: "MARKET",
    priority: "LOW",
    action: "Confirm buyer for harvest window",
    reason: "Tomato demand forecast to rise 9% before your harvest date",
    detail: "FreshCart Wholesale has flagged strong August demand and matches your grade profile.",
    metricLabel: "Est. upside",
    metricValue: "+₹6,400",
  },
  {
    id: "act-4",
    farmId: "KA-00071",
    type: "PEST",
    priority: "HIGH",
    action: "Apply targeted fungicide today",
    reason: "Leaf-spot risk model crossed 60% probability after 3 humid days",
    detail: "Early-stage treatment window closes in ~36 hours based on disease progression model.",
    metricLabel: "Risk level",
    metricValue: "62%",
  },
  {
    id: "act-5",
    farmId: "TN-00212",
    type: "IRRIGATION",
    priority: "HIGH",
    action: "Irrigate 2,100 L within 12 hours",
    reason: "Soil moisture at 22%, no rainfall expected for 4 days",
    detail: "Combined NDVI decline and rising temperature indicate early water stress on fruiting chillies.",
    metricLabel: "Water needed",
    metricValue: "2,100 L",
  },
  {
    id: "act-6",
    farmId: "AP-00089",
    type: "FINANCE",
    priority: "MEDIUM",
    action: "Review input cost overrun",
    reason: "Fertilizer spend is 14% above the seasonal baseline",
    detail: "Consider splitting the next nitrogen application to reduce runoff loss and cost.",
    metricLabel: "Overrun",
    metricValue: "+14%",
  },
  {
    id: "act-7",
    farmId: "KA-00098",
    type: "HARVEST",
    priority: "LOW",
    action: "Plan picking crew for Aug 22",
    reason: "Boll development on track for early harvest window",
    metricLabel: "Confidence",
    metricValue: "88%",
  },
];

export function actionsForFarm(farmId: string) {
  return DECISION_ACTIONS.filter((a) => a.farmId === farmId);
}

export const WEATHER_FORECAST: WeatherDay[] = [
  { day: "Today", date: "Aug 09", tempHigh: 31, tempLow: 24, rainProbability: 72, condition: "rainy" },
  { day: "Tomorrow", date: "Aug 10", tempHigh: 29, tempLow: 23, rainProbability: 58, condition: "cloudy" },
  { day: "Mon", date: "Aug 11", tempHigh: 30, tempLow: 23, rainProbability: 20, condition: "sunny" },
  { day: "Tue", date: "Aug 12", tempHigh: 32, tempLow: 24, rainProbability: 10, condition: "sunny" },
  { day: "Wed", date: "Aug 13", tempHigh: 31, tempLow: 24, rainProbability: 35, condition: "cloudy" },
  { day: "Thu", date: "Aug 14", tempHigh: 28, tempLow: 22, rainProbability: 80, condition: "storm" },
  { day: "Fri", date: "Aug 15", tempHigh: 29, tempLow: 23, rainProbability: 45, condition: "cloudy" },
];

function buildCropSeries(seed: string, days: number, base: number, amp: number, driftPerDay: number) {
  const rand = seededRandom(seed);
  const out: { date: string; value: number }[] = [];
  let v = base;
  const start = new Date("2026-08-09");
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(start);
    d.setDate(d.getDate() - i);
    v += (rand() - 0.5) * amp + driftPerDay;
    out.push({ date: d.toISOString().slice(0, 10), value: Math.round(v * 100) / 100 });
  }
  return out;
}

function buildForecastSeries(seed: string, days: number, base: number, amp: number, driftPerDay: number) {
  const rand = seededRandom(seed + "-fc");
  const out: { date: string; value: number }[] = [];
  let v = base;
  const start = new Date("2026-08-09");
  for (let i = 1; i <= days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    v += (rand() - 0.5) * amp + driftPerDay;
    out.push({ date: d.toISOString().slice(0, 10), value: Math.round(v * 100) / 100 });
  }
  return out;
}

export const CROPS: Crop[] = [
  { name: "Tomato", id: "tomato", currentPrice: 28, unit: "kg", change7d: 6.4, demandTrend: "rising", history: [], forecast: [] },
  { name: "Rice", id: "rice", currentPrice: 32, unit: "kg", change7d: 1.1, demandTrend: "stable", history: [], forecast: [] },
  { name: "Chilli", id: "chilli", currentPrice: 140, unit: "kg", change7d: -3.2, demandTrend: "falling", history: [], forecast: [] },
  { name: "Cotton", id: "cotton", currentPrice: 62, unit: "kg", change7d: 2.8, demandTrend: "rising", history: [], forecast: [] },
  { name: "Maize", id: "maize", currentPrice: 22, unit: "kg", change7d: 0.4, demandTrend: "stable", history: [], forecast: [] },
  { name: "Groundnut", id: "groundnut", currentPrice: 78, unit: "kg", change7d: -1.5, demandTrend: "falling", history: [], forecast: [] },
].map((c) => {
  const hist = buildCropSeries(c.id + "-hist", 21, c.currentPrice * 0.94, c.currentPrice * 0.03, c.change7d > 0 ? 0.15 : -0.1);
  const fc = buildForecastSeries(c.id + "-fc", 10, c.currentPrice, c.currentPrice * 0.025, c.change7d > 0 ? 0.2 : -0.15);
  return {
    ...c,
    history: hist.map((d) => ({ date: d.date, price: d.value })),
    forecast: fc.map((d) => ({ date: d.date, price: d.value, predicted: true })),
  };
});

export const BUYERS: Buyer[] = [
  { id: "b1", name: "FreshCart Wholesale", type: "Wholesaler", location: "Coimbatore", distanceKm: 12, rating: 4.6, offerPrice: 30, crop: "tomato", demandKg: 5000, matchScore: 94, verified: true },
  { id: "b2", name: "Nilgiris Retail Chain", type: "Retail Chain", location: "Coimbatore", distanceKm: 18, rating: 4.8, offerPrice: 29, crop: "tomato", demandKg: 2200, matchScore: 89, verified: true },
  { id: "b3", name: "AgroExport India", type: "Exporter", location: "Chennai", distanceKm: 96, rating: 4.3, offerPrice: 33, crop: "tomato", demandKg: 12000, matchScore: 81, verified: true },
  { id: "b4", name: "Southern Rice Mills", type: "Processor", location: "Thanjavur", distanceKm: 6, rating: 4.5, offerPrice: 33, crop: "rice", demandKg: 20000, matchScore: 92, verified: true },
  { id: "b5", name: "Madurai Spice Traders", type: "Trader", location: "Madurai", distanceKm: 9, rating: 4.1, offerPrice: 132, crop: "chilli", demandKg: 1800, matchScore: 76, verified: false },
  { id: "b6", name: "Coastal Cotton Corp", type: "Ginning Mill", location: "Belagavi", distanceKm: 21, rating: 4.4, offerPrice: 64, crop: "cotton", demandKg: 8000, matchScore: 87, verified: true },
];

export const HARVEST_BATCHES: HarvestBatch[] = [
  { id: "h1", farmId: "TN-00124", crop: "Tomato", quantityKg: 3200, grade: "A", status: "growing", harvestDate: "2026-09-02" },
  { id: "h2", farmId: "TN-00187", crop: "Rice", quantityKg: 8400, grade: "A", status: "growing", harvestDate: "2026-09-28" },
  { id: "h3", farmId: "AP-00033", crop: "Banana", quantityKg: 5100, grade: "A", status: "graded", harvestDate: "2026-08-05" },
  { id: "h4", farmId: "KA-00098", crop: "Cotton", quantityKg: 4300, grade: "B", status: "stored", harvestDate: "2026-08-01" },
  { id: "h5", farmId: "TN-00256", crop: "Tomato", quantityKg: 1100, grade: "B", status: "in-transit", harvestDate: "2026-07-29", destination: "Nilgiris Retail Chain, Coimbatore" },
  { id: "h6", farmId: "AP-00061", crop: "Sugarcane", quantityKg: 9800, grade: "A", status: "delivered", harvestDate: "2026-07-20", destination: "Vizag Sugar Mill" },
];

export const IRRIGATION_EVENTS: IrrigationEvent[] = [
  { id: "i1", farmId: "TN-00124", date: "2026-08-09", volumeL: 0, method: "Drip", status: "skipped", triggeredBy: "AI — rain expected" },
  { id: "i2", farmId: "TN-00124", date: "2026-08-06", volumeL: 2400, method: "Drip", status: "completed", triggeredBy: "AI — soil moisture < 30%" },
  { id: "i3", farmId: "TN-00124", date: "2026-08-03", volumeL: 2100, method: "Drip", status: "completed", triggeredBy: "Scheduled" },
  { id: "i4", farmId: "TN-00124", date: "2026-07-31", volumeL: 2600, method: "Drip", status: "completed", triggeredBy: "AI — soil moisture < 28%" },
  { id: "i5", farmId: "TN-00124", date: "2026-08-11", volumeL: 1900, method: "Drip", status: "scheduled", triggeredBy: "AI — next window" },
];

export const RISKS: RiskItem[] = [
  { id: "r1", category: "Climate", level: "high", title: "Heavy rainfall in next 5 days", description: "IMD forecast shows 80% chance of storm on Aug 14 — risk of waterlogging in low-lying plots.", probability: 80 },
  { id: "r2", category: "Disease", level: "high", title: "Leaf-spot outbreak risk", description: "Sustained humidity above 85% for 3 days has raised fungal risk on groundnut plots.", probability: 62 },
  { id: "r3", category: "Market", level: "moderate", title: "Chilli price softening", description: "Chilli prices down 3.2% over 7 days on higher regional supply.", probability: 55 },
  { id: "r4", category: "Financial", level: "moderate", title: "Input cost overrun", description: "Fertilizer spend trending 14% above seasonal baseline on 2 farms.", probability: 48 },
  { id: "r5", category: "Climate", level: "low", title: "Heat stress window", description: "Short 2-day high-temperature spell expected next week, within tolerance for current crop stage.", probability: 22 },
];

export const NETWORK_STATS = {
  totalFarms: FARMS.length,
  totalAcres: Math.round(FARMS.reduce((s, f) => s + f.areaAcres, 0) * 10) / 10,
  healthy: FARMS.filter((f) => f.status === "healthy").length,
  attention: FARMS.filter((f) => f.status === "attention").length,
  critical: FARMS.filter((f) => f.status === "critical").length,
  avgHealth: Math.round(FARMS.reduce((s, f) => s + f.healthScore, 0) / FARMS.length),
};
