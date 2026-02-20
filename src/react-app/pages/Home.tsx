import { useState, useMemo } from "react";
import { trendingTopics, categories, platforms, Trend } from "@/react-app/data/trends";
import { TrendCard } from "@/react-app/components/TrendCard";
import { ScriptGenerator } from "@/react-app/components/ScriptGenerator";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Badge } from "@/react-app/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/react-app/components/ui/select";
import {
  TrendingUp,
  Search,
  Zap,
  Globe,
  Music,
  Camera,
  Play,
  Twitter,
  Sparkles,
  BarChart3,
} from "lucide-react";

const platformIconMap: Record<string, React.ElementType> = {
  Globe,
  Music,
  Camera,
  Play,
  Twitter,
};

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);

  const filteredTrends = useMemo(() => {
    return trendingTopics.filter((trend) => {
      const matchesCategory =
        selectedCategory === "All" || trend.category === selectedCategory;
      const matchesPlatform =
        selectedPlatform === "all" || trend.platform === selectedPlatform;
      const matchesSearch =
        searchQuery === "" ||
        trend.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trend.hashtags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesCategory && matchesPlatform && matchesSearch;
    });
  }, [selectedCategory, selectedPlatform, searchQuery]);

  const topMomentumTrend = useMemo(() => {
    return [...trendingTopics].sort((a, b) => b.momentum - a.momentum)[0];
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-pink-500 to-accent flex items-center justify-center text-white shadow-lg shadow-primary/25">
                  <Zap className="w-5 h-5" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-background animate-pulse" />
              </div>
              <div>
                <h1 className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  TrendPulse
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Predict • Create • Grow
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="hidden sm:flex gap-1.5 bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20"
              >
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                Live Trends
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero section */}
        <div className="relative mb-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/10 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  Discover What's Trending
                </h2>
                <p className="text-muted-foreground max-w-xl">
                  AI-powered trend forecasting to help you create viral content.
                  Stay ahead of the curve with real-time predictions.
                </p>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-card/80 backdrop-blur-sm border shadow-lg">
                <div className="p-3 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 text-white">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">
                    TOP TREND
                  </p>
                  <p className="font-semibold">{topMomentumTrend?.topic}</p>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    {topMomentumTrend?.momentum}% momentum
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            {
              icon: TrendingUp,
              label: "Active Trends",
              value: trendingTopics.length,
              color: "from-green-500 to-emerald-500",
            },
            {
              icon: BarChart3,
              label: "Avg. Momentum",
              value:
                Math.round(
                  trendingTopics.reduce((a, b) => a + b.momentum, 0) /
                    trendingTopics.length
                ) + "%",
              color: "from-blue-500 to-cyan-500",
            },
            {
              icon: Sparkles,
              label: "Hot Topics",
              value: trendingTopics.filter((t) => t.momentum >= 85).length,
              color: "from-amber-500 to-orange-500",
            },
            {
              icon: Globe,
              label: "Platforms",
              value: "4",
              color: "from-violet-500 to-purple-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-card border hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search trends or hashtags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {platforms.map((platform) => {
              const Icon = platformIconMap[platform.icon];
              return (
                <Button
                  key={platform.id}
                  variant={
                    selectedPlatform === platform.id ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`gap-2 whitespace-nowrap ${
                    selectedPlatform === platform.id
                      ? "bg-gradient-to-r from-primary to-accent text-white border-0"
                      : ""
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{platform.name}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Trend Grid */}
        {filteredTrends.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTrends.map((trend) => (
              <TrendCard
                key={trend.id}
                trend={trend}
                onGenerateScript={setSelectedTrend}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No trends found</h3>
            <p className="text-muted-foreground">
              Try adjusting your filters or search query
            </p>
          </div>
        )}
      </main>

      {/* Script Generator Modal */}
      {selectedTrend && (
        <ScriptGenerator
          trend={selectedTrend}
          onClose={() => setSelectedTrend(null)}
        />
      )}

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="font-semibold">TrendPulse</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Powered by AI trend analysis
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
