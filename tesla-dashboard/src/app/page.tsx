"use client";

import { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/header";
import { StockCard } from "@/components/stock-card";
import { StockChart } from "@/components/stock-chart";
import { NewsFeed } from "@/components/news-feed";
import { FinancialInfo } from "@/components/financial-info";
import { VehicleModels } from "@/components/vehicle-models";
import { Competitors } from "@/components/competitors";
import { CompanyInfo } from "@/components/company-info";
import {
  fetchStockData,
  fetchStockHistory,
  fetchNews,
  fetchFinancialData,
  fetchVehicleModels,
  fetchCompetitors,
  getCompanyInfo,
} from "@/lib/api";
import {
  StockData,
  StockHistoryPoint,
  NewsItem,
  FinancialData,
  VehicleModel,
  CompetitorData,
} from "@/types/tesla";

const REFRESH_INTERVAL = 60000; // 1분마다 자동 새로고침

export default function Dashboard() {
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [stockHistory, setStockHistory] = useState<StockHistoryPoint[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [financialData, setFinancialData] = useState<FinancialData | null>(null);
  const [vehicles, setVehicles] = useState<VehicleModel[]>([]);
  const [competitors, setCompetitors] = useState<CompetitorData[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const companyInfo = getCompanyInfo();

  const loadData = useCallback(async (showRefreshing = true) => {
    if (showRefreshing) setIsRefreshing(true);

    try {
      const [stock, history, newsData, financial, vehicleData, competitorData] =
        await Promise.all([
          fetchStockData(),
          fetchStockHistory(),
          fetchNews(),
          fetchFinancialData(),
          fetchVehicleModels(),
          fetchCompetitors(),
        ]);

      setStockData(stock);
      setStockHistory(history);
      setNews(newsData);
      setFinancialData(financial);
      setVehicles(vehicleData);
      setCompetitors(competitorData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData(false);

    // 자동 새로고침 설정
    const interval = setInterval(() => {
      loadData(false);
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [loadData]);

  return (
    <div className="min-h-screen bg-background">
      <Header
        lastUpdated={lastUpdated}
        onRefresh={() => loadData(true)}
        isRefreshing={isRefreshing}
      />

      <main className="container px-4 py-6">
        {/* 주요 지표 섹션 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
          <StockCard data={stockData} loading={loading} />
          <div className="md:col-span-1 lg:col-span-2">
            <StockChart data={stockHistory} loading={loading} />
          </div>
        </div>

        {/* 뉴스 & 재무 정보 섹션 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mb-6">
          <div className="md:col-span-1 lg:col-span-2">
            <NewsFeed data={news} loading={loading} />
          </div>
          <FinancialInfo data={financialData} loading={loading} />
        </div>

        {/* 차량 라인업 */}
        <div className="mb-6">
          <VehicleModels data={vehicles} loading={loading} />
        </div>

        {/* 경쟁사 & 기업 정보 */}
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <Competitors
            data={competitors}
            teslaMarketCap={stockData?.marketCap || 790000000000}
            loading={loading}
          />
          <CompanyInfo data={companyInfo} />
        </div>

        {/* 푸터 */}
        <footer className="text-center text-sm text-muted-foreground py-6 border-t">
          <p>Tesla 정보 대시보드 - 실시간 기업 정보</p>
          <p className="mt-1">
            데이터 출처: Yahoo Finance, Finnhub | 자동 새로고침: 1분 간격
          </p>
        </footer>
      </main>
    </div>
  );
}
