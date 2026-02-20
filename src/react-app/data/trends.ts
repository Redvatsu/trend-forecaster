export interface Trend {
  id: string;
  topic: string;
  category: string;
  platform: "tiktok" | "instagram" | "youtube" | "twitter";
  momentum: number; // 0-100
  predictedPeak: string;
  volume: string;
  sentiment: "positive" | "neutral" | "negative";
  description: string;
  hashtags: string[];
}

export const trendingTopics: Trend[] = [
  {
    id: "1",
    topic: "AI Art Tutorials",
    category: "Technology",
    platform: "tiktok",
    momentum: 92,
    predictedPeak: "Next 3 days",
    volume: "2.4M",
    sentiment: "positive",
    description: "Step-by-step tutorials showing how to create stunning AI-generated artwork using various tools and techniques.",
    hashtags: ["#AIArt", "#AITutorial", "#DigitalArt", "#Midjourney"],
  },
  {
    id: "2",
    topic: "Morning Routine Productivity",
    category: "Lifestyle",
    platform: "youtube",
    momentum: 87,
    predictedPeak: "Next 5 days",
    volume: "1.8M",
    sentiment: "positive",
    description: "Content creators sharing their optimized morning routines for maximum productivity and wellness.",
    hashtags: ["#MorningRoutine", "#Productivity", "#WakeUp", "#HealthyHabits"],
  },
  {
    id: "3",
    topic: "Budget Travel Hacks 2025",
    category: "Travel",
    platform: "instagram",
    momentum: 78,
    predictedPeak: "Next 7 days",
    volume: "950K",
    sentiment: "positive",
    description: "Money-saving travel tips and destination guides for budget-conscious travelers.",
    hashtags: ["#BudgetTravel", "#TravelHacks", "#CheapTravel", "#Wanderlust"],
  },
  {
    id: "4",
    topic: "Minimalist Home Office",
    category: "Interior Design",
    platform: "tiktok",
    momentum: 85,
    predictedPeak: "Next 4 days",
    volume: "1.2M",
    sentiment: "positive",
    description: "Clean, functional workspace setups that boost focus and creativity with minimal clutter.",
    hashtags: ["#HomeOffice", "#Minimalist", "#WFH", "#DeskSetup"],
  },
  {
    id: "5",
    topic: "Protein Coffee Recipes",
    category: "Food & Drink",
    platform: "tiktok",
    momentum: 94,
    predictedPeak: "Next 2 days",
    volume: "3.1M",
    sentiment: "positive",
    description: "High-protein coffee drinks that combine caffeine with fitness nutrition goals.",
    hashtags: ["#ProteinCoffee", "#Proffee", "#FitnessTips", "#HealthyRecipes"],
  },
  {
    id: "6",
    topic: "Side Hustle Confessions",
    category: "Business",
    platform: "twitter",
    momentum: 71,
    predictedPeak: "Next 6 days",
    volume: "680K",
    sentiment: "neutral",
    description: "Real stories about side hustles—the wins, failures, and lessons learned.",
    hashtags: ["#SideHustle", "#PassiveIncome", "#Entrepreneur", "#HustleCulture"],
  },
];

export const categories = [
  "All",
  "Technology",
  "Lifestyle",
  "Travel",
  "Interior Design",
  "Food & Drink",
  "Business",
  "Fashion",
  "Fitness",
  "Entertainment",
];

export const platforms = [
  { id: "all", name: "All Platforms", icon: "Globe" },
  { id: "tiktok", name: "TikTok", icon: "Music" },
  { id: "instagram", name: "Instagram", icon: "Camera" },
  { id: "youtube", name: "YouTube", icon: "Play" },
  { id: "twitter", name: "X / Twitter", icon: "Twitter" },
];
