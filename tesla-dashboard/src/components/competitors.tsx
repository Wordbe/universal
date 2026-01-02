"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, TrendingUp, TrendingDown } from "lucide-react";
import { CompetitorData } from "@/types/tesla";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

interface CompetitorsProps {
  data: CompetitorData[];
  teslaMarketCap: number;
  loading: boolean;
}

export function Competitors({ data, teslaMarketCap, loading }: CompetitorsProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-5 w-5 text-[#e82127]" />
            경쟁사 비교
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[200px] w-full mb-4" />
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-12" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Tesla를 포함한 시가총액 비교 데이터
  const marketCapData = [
    { name: "Tesla", marketCap: teslaMarketCap / 1000000000, color: "#e82127" },
    ...data.map((comp) => ({
      name: comp.name,
      marketCap: comp.marketCap / 1000000000,
      color: comp.color,
    })),
  ].sort((a, b) => b.marketCap - a.marketCap);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Users className="h-5 w-5 text-[#e82127]" />
          경쟁사 비교
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* 시가총액 차트 */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">시가총액 비교 (십억 달러)</p>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={marketCapData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => `$${v}B`} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={60} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value) => [`$${Number(value).toFixed(1)}B`, "시가총액"]}
              />
              <Bar dataKey="marketCap" radius={[0, 4, 4, 0]}>
                {marketCapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 경쟁사 주가 목록 */}
        <div className="space-y-2">
          {data.map((competitor) => {
            const isPositive = competitor.change >= 0;
            return (
              <div
                key={competitor.ticker}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-2 h-8 rounded-full"
                    style={{ backgroundColor: competitor.color }}
                  />
                  <div>
                    <p className="font-medium text-sm">{competitor.name}</p>
                    <p className="text-xs text-muted-foreground">{competitor.ticker}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold">${competitor.price.toFixed(2)}</p>
                  <Badge
                    variant={isPositive ? "default" : "destructive"}
                    className={`text-xs ${isPositive ? "bg-green-600" : ""}`}
                  >
                    {isPositive ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {isPositive ? "+" : ""}
                    {competitor.changePercent.toFixed(2)}%
                  </Badge>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
