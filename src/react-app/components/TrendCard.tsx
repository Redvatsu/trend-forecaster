import { Trend } from "@/react-app/data/trends";
import { Badge } from "@/react-app/components/ui/badge";
import { Card } from "@/react-app/components/ui/card";
import { Button } from "@/react-app/components/ui/button";
import {
  TrendingUp,
  Clock,
  BarChart3,
  Sparkles,
  Music,
  Camera,
  Play,
  Twitter,
} from "lucide-react";

interface TrendCardProps {
  trend: Trend;
  onGenerateScript: (trend: Trend) => void;
}

const platformIcons = {
  tiktok: Music,
  instagram: Camera,
  youtube: Play,
  twitter: Twitter,
};

const platformColors = {
  tiktok: "from-pink-500 to-violet-500",
  instagram: "from-amber-500 via-pink-500 to-purple-500",
  youtube: "from-red-500 to-red-600",
  twitter: "from-sky-400 to-blue-500",
};

export function TrendCard({ trend, onGenerateScript }: TrendCardProps) {
  const PlatformIcon = platformIcons[trend.platform];

  return (
    <Card className="group relative overflow-hidden border-0 bg-card/60 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      {/* Gradient accent */}
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${platformColors[trend.platform]}`}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div
                className={`p-1.5 rounded-lg bg-gradient-to-br ${platformColors[trend.platform]} text-white`}
              >
                <PlatformIcon className="w-3.5 h-3.5" />
              </div>
              <Badge variant="secondary" className="text-xs font-medium">
                {trend.category}
              </Badge>
            </div>
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {trend.topic}
            </h3>
          </div>

          {/* Momentum indicator */}
          <div className="flex flex-col items-center">
            <div
              className={`relative w-12 h-12 rounded-full flex items-center justify-center ${
                trend.momentum >= 90
                  ? "bg-gradient-to-br from-green-400 to-emerald-500"
                  : trend.momentum >= 75
                    ? "bg-gradient-to-br from-amber-400 to-orange-500"
                    : "bg-gradient-to-br from-slate-400 to-slate-500"
              }`}
            >
              <span className="text-white font-bold text-sm">
                {trend.momentum}
              </span>
            </div>
            <span className="text-[10px] text-muted-foreground mt-1 font-medium">
              MOMENTUM
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {trend.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-muted-foreground">{trend.volume}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <Clock className="w-4 h-4 text-amber-500" />
            <span className="text-muted-foreground text-xs">
              {trend.predictedPeak}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <BarChart3 className="w-4 h-4 text-blue-500" />
            <span className="text-muted-foreground capitalize">
              {trend.sentiment}
            </span>
          </div>
        </div>

        {/* Hashtags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {trend.hashtags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium"
            >
              {tag}
            </span>
          ))}
          {trend.hashtags.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
              +{trend.hashtags.length - 3}
            </span>
          )}
        </div>

        {/* Action */}
        <Button
          onClick={() => onGenerateScript(trend)}
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-0 gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Generate Script
        </Button>
      </div>
    </Card>
  );
}
