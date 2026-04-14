import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface Props {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  color?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, color }: Props) {
  return (
    <div className="glass premium-shadow rounded-2xl p-6 hover-lift animate-slide-up group relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground font-medium mb-2">{title}</p>
            <p className="text-3xl font-bold text-card-foreground mb-3">{value}</p>
            {trend !== undefined && (
              <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full inline-flex ${
                trend >= 0 
                  ? 'bg-success/10 text-success' 
                  : 'bg-destructive/10 text-destructive'
              }`}>
                {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                <span>{Math.abs(trend)}% from last month</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 ${
            color || 'gradient-primary text-primary-foreground'
          }`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
