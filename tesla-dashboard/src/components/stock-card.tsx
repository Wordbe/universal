"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import { StockData } from "@/types/tesla";
import { Skeleton } from "@/components/ui/skeleton";

interface StockCardProps {
  data: StockData | null;
  loading: boolean;
}

export function StockCard({ data, loading }: StockCardProps) {
  if (loading || !data) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#e82127]" />
            주가 정보
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-12 w-32 mb-4" />
          <div className="grid grid-cols-2 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-8" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const isPositive = data.change >= 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Activity className="h-5 w-5 text-[#e82127]" />
            주가 정보
          </CardTitle>
          <Badge variant="outline" className="font-mono">
            NASDAQ: TSLA
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-3 mb-4">
          <span className="text-4xl font-bold">${data.price.toFixed(2)}</span>
          <Badge
            variant={isPositive ? "default" : "destructive"}
            className={`flex items-center gap-1 ${
              isPositive ? "bg-green-600 hover:bg-green-700" : ""
            }`}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {isPositive ? "+" : ""}
            {data.change.toFixed(2)} ({data.changePercent.toFixed(2)}%)
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">시가</span>
            <span className="font-medium">${data.open.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">전일종가</span>
            <span className="font-medium">${data.previousClose.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">고가</span>
            <span className="font-medium text-green-600">${data.high.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">저가</span>
            <span className="font-medium text-red-600">${data.low.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">거래량</span>
            <span className="font-medium">{formatNumber(data.volume)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">시가총액</span>
            <span className="font-medium">${formatMarketCap(data.marketCap)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + "B";
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(2) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(2) + "K";
  }
  return num.toString();
}

function formatMarketCap(num: number): string {
  if (num >= 1000000000000) {
    return (num / 1000000000000).toFixed(2) + "T";
  }
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(2) + "B";
  }
  return formatNumber(num);
}
