"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, User, MapPin, Users, Calendar, Globe } from "lucide-react";
import { CompanyInfo as CompanyInfoType } from "@/types/tesla";

interface CompanyInfoProps {
  data: CompanyInfoType;
}

export function CompanyInfo({ data }: CompanyInfoProps) {
  const infoItems = [
    { icon: User, label: "CEO", value: data.ceo },
    { icon: Calendar, label: "설립", value: `${data.founded}년` },
    { icon: MapPin, label: "본사", value: data.headquarters },
    { icon: Users, label: "직원 수", value: data.employees.toLocaleString() + "명" },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-[#e82127]" />
            기업 정보
          </CardTitle>
          <Badge className="bg-[#e82127] hover:bg-[#c91d22]">
            {data.ticker}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{data.description}</p>

        <div className="grid grid-cols-2 gap-3">
          {infoItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 p-2 rounded-lg bg-muted/50"
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="text-sm font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href={data.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 mt-4 text-sm text-[#e82127] hover:underline"
        >
          <Globe className="h-4 w-4" />
          공식 웹사이트 방문
        </a>
      </CardContent>
    </Card>
  );
}
