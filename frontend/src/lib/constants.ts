import { SoilInput } from "@/types";

export interface FeatureMeta {
  key: keyof SoilInput;
  label: string;
  shortLabel: string;
  unit: string;
  placeholder: string;
  min: number;
  max: number;
  step: number;
  description: string;
  tooltip: string;
  educationalNote: string;
  /** Descriptive min/max/mean from the bundled Crop_recommendation.csv training dataset (NOT agronomic standards). */
  datasetRange: {
    min: number;
    max: number;
    mean: number;
  };
  color: string;
}

export const SOIL_FEATURES: FeatureMeta[] = [
  {
    key: "N",
    label: "Nitrogen (N)",
    shortLabel: "Nitrogen",
    unit: "kg/ha",
    placeholder: "e.g. 90",
    min: 0,
    max: 300,
    step: 1,
    description: "Primary macronutrient supporting leaf and vegetative growth.",
    tooltip:
      "Enter the soil nitrogen ratio value in kg/ha. In the reference dataset, recorded samples span 0 to 140.",
    educationalNote:
      "Nitrogen is a core component of chlorophyll and amino acids. It drives canopy development and vegetative vigor across grain, fiber, and leafy crops.",
    datasetRange: { min: 0, max: 140, mean: 50.55 },
    color: "#0F260C",
  },
  {
    key: "P",
    label: "Phosphorus (P)",
    shortLabel: "Phosphorus",
    unit: "kg/ha",
    placeholder: "e.g. 42",
    min: 0,
    max: 300,
    step: 1,
    description: "Essential macronutrient for root development and flowering.",
    tooltip:
      "Enter the soil phosphorus ratio value in kg/ha. In the reference dataset, recorded samples span 5 to 145.",
    educationalNote:
      "Phosphorus supports energy transfer (ATP), early root establishment, seed formation, and reproductive maturity in plants.",
    datasetRange: { min: 5, max: 145, mean: 53.36 },
    color: "#5E9E26",
  },
  {
    key: "K",
    label: "Potassium (K)",
    shortLabel: "Potassium",
    unit: "kg/ha",
    placeholder: "e.g. 43",
    min: 0,
    max: 300,
    step: 1,
    description: "Regulates water balance, enzyme activation, and crop resilience.",
    tooltip:
      "Enter the soil potassium ratio value in kg/ha. In the reference dataset, recorded samples span 5 to 205.",
    educationalNote:
      "Potassium aids stomatal regulation, sugar transport, stalk strength, and overall plant stress tolerance during dry or cool periods.",
    datasetRange: { min: 5, max: 205, mean: 48.15 },
    color: "#6FA85B",
  },
  {
    key: "temperature",
    label: "Temperature",
    shortLabel: "Temperature",
    unit: "°C",
    placeholder: "e.g. 20.8",
    min: -10,
    max: 60,
    step: 0.1,
    description: "Ambient air temperature representative of the growing season.",
    tooltip:
      "Enter average growing temperature in degrees Celsius (°C). Reference dataset values span 8.8 to 43.7 °C.",
    educationalNote:
      "Ambient temperature influences germination rates, respiration, photosynthesis efficiency, and the thermal suitability of cool- vs. warm-season crops.",
    datasetRange: { min: 8.83, max: 43.68, mean: 25.62 },
    color: "#9FE03A",
  },
  {
    key: "humidity",
    label: "Humidity",
    shortLabel: "Humidity",
    unit: "%",
    placeholder: "e.g. 82",
    min: 0,
    max: 100,
    step: 0.1,
    description: "Relative atmospheric moisture level in percentage.",
    tooltip:
      "Enter relative humidity between 0% and 100%. Reference dataset values span 14.3% to 100%.",
    educationalNote:
      "Relative humidity affects evapotranspiration demand, pollination dynamics, and moisture retention across tropical, temperate, and arid climates.",
    datasetRange: { min: 14.26, max: 99.98, mean: 71.48 },
    color: "#2F7552",
  },
  {
    key: "ph",
    label: "Soil pH",
    shortLabel: "Soil pH",
    unit: "pH",
    placeholder: "e.g. 6.5",
    min: 0,
    max: 14,
    step: 0.1,
    description: "Measure of soil acidity or alkalinity on a 0–14 scale.",
    tooltip:
      "Enter soil pH between 0 (strongly acidic) and 14 (strongly alkaline). Reference dataset values span 3.5 to 9.9.",
    educationalNote:
      "Soil pH affects the chemical availability of nutrients such as nitrogen, phosphorus, potassium, and micronutrients for root uptake.",
    datasetRange: { min: 3.5, max: 9.94, mean: 6.47 },
    color: "#4F9B6E",
  },
  {
    key: "rainfall",
    label: "Rainfall",
    shortLabel: "Rainfall",
    unit: "mm",
    placeholder: "e.g. 202",
    min: 0,
    max: 1000,
    step: 0.1,
    description: "Seasonal or expected precipitation amount in millimeters.",
    tooltip:
      "Enter rainfall in millimeters (mm). Reference dataset values span 20.2 to 298.6 mm.",
    educationalNote:
      "Precipitation shapes soil moisture availability, irrigation planning, and whether water-intensive or drought-tolerant crops are typically favored.",
    datasetRange: { min: 20.21, max: 298.56, mean: 103.46 },
    color: "#8EC365",
  },
];

export const EXAMPLE_PRESETS: Array<{ label: string; description: string; values: SoilInput }> = [
  {
    label: "Sample A (Humid / High Rain)",
    description: "Illustrative input values for testing the model",
    values: { N: 90, P: 42, K: 43, temperature: 20.8, humidity: 82, ph: 6.5, rainfall: 202 },
  },
  {
    label: "Sample B (Warm / Dry)",
    description: "Illustrative input values for testing the model",
    values: { N: 40, P: 68, K: 80, temperature: 18.5, humidity: 16, ph: 6.9, rainfall: 82 },
  },
  {
    label: "Sample C (Moderate / Balanced)",
    description: "Illustrative input values for testing the model",
    values: { N: 78, P: 48, K: 22, temperature: 23.2, humidity: 64, ph: 6.2, rainfall: 95 },
  },
];

export interface CropInfo {
  displayName: string;
  category: string;
  seasonNote: string;
  accentColor: string;
  tintBg: string;
}

export const CROP_METADATA: Record<string, CropInfo> = {
  rice: { displayName: "Rice", category: "Cereal Grain", seasonNote: "Warm, high-moisture staple crop", accentColor: "#0F260C", tintBg: "#EBF3EE" },
  maize: { displayName: "Maize", category: "Cereal Grain", seasonNote: "Adaptable warm-season grain", accentColor: "#7A6A1F", tintBg: "#F7F3E3" },
  chickpea: { displayName: "Chickpea", category: "Pulse / Legume", seasonNote: "Nitrogen-fixing dryland legume", accentColor: "#8A6D3B", tintBg: "#F6EFE4" },
  kidneybeans: { displayName: "Kidney Beans", category: "Pulse / Legume", seasonNote: "Cool-to-moderate legume crop", accentColor: "#7A3434", tintBg: "#F5E9E9" },
  pigeonpeas: { displayName: "Pigeon Peas", category: "Pulse / Legume", seasonNote: "Resilient semi-arid pulse", accentColor: "#6B5E3A", tintBg: "#F3EFE5" },
  mothbeans: { displayName: "Moth Beans", category: "Pulse / Legume", seasonNote: "Heat-tolerant arid legume", accentColor: "#7B6746", tintBg: "#F4EFE7" },
  mungbean: { displayName: "Mung Bean", category: "Pulse / Legume", seasonNote: "Short-duration green legume", accentColor: "#5E9E26", tintBg: "#EBF5EE" },
  blackgram: { displayName: "Black Gram", category: "Pulse / Legume", seasonNote: "Warm-season protein pulse", accentColor: "#38463E", tintBg: "#ECEFED" },
  lentil: { displayName: "Lentil", category: "Pulse / Legume", seasonNote: "Cool-season nitrogen-fixing pulse", accentColor: "#7C5A3C", tintBg: "#F5ECE4" },
  pomegranate: { displayName: "Pomegranate", category: "Fruit Crop", seasonNote: "Drought-tolerant orchard fruit", accentColor: "#8A3140", tintBg: "#F7E9EC" },
  banana: { displayName: "Banana", category: "Fruit Crop", seasonNote: "Tropical moisture-loving fruit", accentColor: "#7D721E", tintBg: "#F7F4E1" },
  mango: { displayName: "Mango", category: "Fruit Crop", seasonNote: "Warm-climate orchard fruit", accentColor: "#9A671F", tintBg: "#F8F0E3" },
  grapes: { displayName: "Grapes", category: "Fruit Crop", seasonNote: "Temperate vine fruit crop", accentColor: "#5B3E6E", tintBg: "#F1ECF5" },
  watermelon: { displayName: "Watermelon", category: "Fruit / Melon", seasonNote: "Warm-season creeping vine crop", accentColor: "#2E6F49", tintBg: "#EBF4EE" },
  muskmelon: { displayName: "Muskmelon", category: "Fruit / Melon", seasonNote: "Sun-loving warm-season melon", accentColor: "#9C6E33", tintBg: "#F7F0E6" },
  apple: { displayName: "Apple", category: "Fruit Crop", seasonNote: "Cool-temperate orchard fruit", accentColor: "#8E3333", tintBg: "#F7EAEA" },
  orange: { displayName: "Orange", category: "Citrus Crop", seasonNote: "Subtropical citrus orchard crop", accentColor: "#A65E1A", tintBg: "#F9EFE4" },
  papaya: { displayName: "Papaya", category: "Fruit Crop", seasonNote: "Fast-growing tropical fruit", accentColor: "#966323", tintBg: "#F8F1E7" },
  coconut: { displayName: "Coconut", category: "Plantation Crop", seasonNote: "Humid coastal perennial palm", accentColor: "#4E6E47", tintBg: "#EDF3EB" },
  cotton: { displayName: "Cotton", category: "Fiber Crop", seasonNote: "Warm-climate fiber crop", accentColor: "#4B6156", tintBg: "#EDF1EE" },
  jute: { displayName: "Jute", category: "Fiber Crop", seasonNote: "Humid warm-season natural fiber", accentColor: "#4D693C", tintBg: "#EEF3EA" },
  coffee: { displayName: "Coffee", category: "Plantation Crop", seasonNote: "Elevated humid shade-grown crop", accentColor: "#5B4333", tintBg: "#F2ECE7" },
};

export function formatCropName(raw: string): string {
  const key = raw.toLowerCase().trim();
  if (CROP_METADATA[key]) return CROP_METADATA[key].displayName;
  return raw
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getCropMeta(raw: string): CropInfo {
  const key = raw.toLowerCase().trim();
  return (
    CROP_METADATA[key] ?? {
      displayName: formatCropName(raw),
      category: "Agricultural Crop",
      seasonNote: "Recommended by trained ML model",
      accentColor: "#0F260C",
      tintBg: "#EBF3EE",
    }
  );
}

export const LANDING_FAQS = [
  {
    question: "How does AgriMind AI generate crop recommendations?",
    answer:
      "Every prediction is computed directly by the trained machine learning model served through our FastAPI backend. When you submit your seven soil and environmental measurements, they are validated, ordered to match the model's exact training features, and passed to the classifier for real-time inference.",
  },
  {
    question: "What does the model confidence score mean?",
    answer:
      "When the loaded model supports probability estimation (predict_proba), the confidence score represents the classifier's relative probability estimate across its trained crop classes for your specific inputs. It is not a guarantee of crop yield or cultivation success.",
  },
  {
    question: "Which parameters do I need to enter?",
    answer:
      "You need seven values: Nitrogen (N), Phosphorus (P), Potassium (K), ambient Temperature (°C), Relative Humidity (%), Soil pH, and Rainfall (mm). Local soil testing labs or agricultural extension offices can help you obtain accurate soil nutrient readings.",
  },
  {
    question: "Is my prediction history stored safely?",
    answer:
      "Yes. Your saved recommendations are stored locally in your browser so you can review, filter, compare, export printable PDF reports, or delete entries at any time without creating an external account.",
  },
  {
    question: "Should I rely solely on the AI recommendation for planting?",
    answer:
      "AgriMind AI is a decision-support tool designed to help narrow down candidate crops based on soil and climate features. Always combine model insights with local agronomic advice, soil lab diagnostics, water availability, and seasonal market considerations.",
  },
];
