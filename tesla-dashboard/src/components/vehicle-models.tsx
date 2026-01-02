"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Car, Zap, Gauge, Timer } from "lucide-react";
import { VehicleModel } from "@/types/tesla";
import { Skeleton } from "@/components/ui/skeleton";

interface VehicleModelsProps {
  data: VehicleModel[];
  loading: boolean;
}

export function VehicleModels({ data, loading }: VehicleModelsProps) {
  if (loading) {
    return (
      <Card className="col-span-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg flex items-center gap-2">
            <Car className="h-5 w-5 text-[#e82127]" />
            차량 라인업
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-48 w-64 flex-shrink-0" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Car className="h-5 w-5 text-[#e82127]" />
          차량 라인업
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap">
          <div className="flex gap-4 pb-4">
            {data.map((vehicle) => (
              <div
                key={vehicle.name}
                className="w-72 flex-shrink-0 p-4 rounded-xl border bg-gradient-to-br from-card to-muted/30 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{vehicle.name}</h3>
                    <Badge variant="outline" className="text-xs">
                      {vehicle.type}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">시작가</p>
                    <p className="font-bold text-[#e82127]">
                      ${vehicle.startingPrice.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="h-24 flex items-center justify-center bg-muted/50 rounded-lg mb-3">
                  <Car className="h-16 w-16 text-muted-foreground/50" />
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2 rounded-lg bg-muted/50">
                    <Zap className="h-4 w-4 mx-auto mb-1 text-[#e82127]" />
                    <p className="text-muted-foreground">주행거리</p>
                    <p className="font-medium">{vehicle.range}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/50">
                    <Timer className="h-4 w-4 mx-auto mb-1 text-[#e82127]" />
                    <p className="text-muted-foreground">가속</p>
                    <p className="font-medium text-[10px]">{vehicle.acceleration}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-muted/50">
                    <Gauge className="h-4 w-4 mx-auto mb-1 text-[#e82127]" />
                    <p className="text-muted-foreground">최고속도</p>
                    <p className="font-medium">{vehicle.topSpeed}</p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1">
                  {vehicle.features.slice(0, 2).map((feature) => (
                    <Badge
                      key={feature}
                      variant="secondary"
                      className="text-[10px] font-normal"
                    >
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
