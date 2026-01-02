"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DollarSign, TrendingUp, TrendingDown, PieChart } from "lucide-react";
import { FinancialData } from "@/types/tesla";
import { Skeleton } from "@/components/ui/skeleton";

interface FinancialInfoProps {
  data: FinancialData | null;
  loading: boolean;
}

export function FinancialInfo({ data, loading }: FinancialInfoProps) {
  if (loading || !data) {
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-[#e82127]" />
            재무 정보
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  const metrics = [
    {
      label: "매출",
      value: `$${data.revenue}B`,
      change: data.revenueGrowth,
      suffix: "YoY",
    },
    {
      label: "순이익",
      value: `$${data.netIncome}B`,
      change: data.netIncomeGrowth,
      suffix: "YoY",
    },
    {
      label: "매출총이익률",
      value: `${data.grossMargin}%`,
      isPercent: true,
    },
    {
      label: "영업이익률",
      value: `${data.operatingMargin}%`,
      isPercent: true,
    },
    {
      label: "EPS",
      value: `$${data.eps}`,
    },
    {
      label: "P/E 비율",
      value: data.peRatio.toFixed(1),
    },
    {
      label: "현금 보유",
      value: `$${data.totalCash}B`,
    },
    {
      label: "잉여현금흐름",
      value: `$${data.freeCashFlow}B`,
    },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-[#e82127]" />
            재무 정보
          </CardTitle>
          <Badge variant="secondary">
            {data.year} {data.quarter}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="p-3 rounded-lg bg-muted/50 space-y-1"
            >
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold">{metric.value}</span>
                {metric.change !== undefined && (
                  <span
                    className={`text-xs flex items-center ${
                      metric.change >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {metric.change >= 0 ? (
                      <TrendingUp className="h-3 w-3 mr-0.5" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-0.5" />
                    )}
                    {metric.change >= 0 ? "+" : ""}
                    {metric.change.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <PieChart className="h-4 w-4" />
            <span>시가총액</span>
          </div>
          <span className="font-bold text-lg">${data.marketCap}B</span>
        </div>
      </CardContent>
    </Card>
  );
}
