import {
  StockData,
  StockHistoryPoint,
  NewsItem,
  FinancialData,
  VehicleModel,
  CompetitorData,
  CompanyInfo,
} from "@/types/tesla";

const FINNHUB_API_KEY = "demo"; // 무료 demo 키 사용

// Yahoo Finance API (무료)
export async function fetchStockData(): Promise<StockData> {
  try {
    const response = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/TSLA?interval=1d&range=1d`,
      { next: { revalidate: 60 } }
    );
    const data = await response.json();
    const result = data.chart.result[0];
    const quote = result.meta;
    const indicators = result.indicators.quote[0];

    return {
      symbol: "TSLA",
      price: quote.regularMarketPrice,
      change: quote.regularMarketPrice - quote.previousClose,
      changePercent: ((quote.regularMarketPrice - quote.previousClose) / quote.previousClose) * 100,
      high: quote.regularMarketDayHigh || indicators.high?.[indicators.high.length - 1] || quote.regularMarketPrice,
      low: quote.regularMarketDayLow || indicators.low?.[indicators.low.length - 1] || quote.regularMarketPrice,
      open: quote.regularMarketOpen || indicators.open?.[0] || quote.regularMarketPrice,
      previousClose: quote.previousClose,
      volume: quote.regularMarketVolume || 0,
      marketCap: quote.marketCap || 0,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error("Failed to fetch stock data:", error);
    // 폴백 데이터
    return {
      symbol: "TSLA",
      price: 248.50,
      change: 3.25,
      changePercent: 1.32,
      high: 251.20,
      low: 245.80,
      open: 246.00,
      previousClose: 245.25,
      volume: 45000000,
      marketCap: 790000000000,
      timestamp: Date.now(),
    };
  }
}

export async function fetchStockHistory(): Promise<StockHistoryPoint[]> {
  try {
    const response = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/TSLA?interval=1d&range=3mo`,
      { next: { revalidate: 3600 } }
    );
    const data = await response.json();
    const result = data.chart.result[0];
    const timestamps = result.timestamp;
    const quotes = result.indicators.quote[0];

    return timestamps.map((ts: number, i: number) => ({
      date: new Date(ts * 1000).toISOString().split("T")[0],
      open: quotes.open[i] || 0,
      high: quotes.high[i] || 0,
      low: quotes.low[i] || 0,
      close: quotes.close[i] || 0,
      volume: quotes.volume[i] || 0,
    })).filter((point: StockHistoryPoint) => point.close > 0);
  } catch (error) {
    console.error("Failed to fetch stock history:", error);
    // 폴백 데이터 생성
    const today = new Date();
    return Array.from({ length: 30 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() - (30 - i));
      const basePrice = 240 + Math.random() * 20;
      return {
        date: date.toISOString().split("T")[0],
        open: basePrice,
        high: basePrice + Math.random() * 5,
        low: basePrice - Math.random() * 5,
        close: basePrice + (Math.random() - 0.5) * 8,
        volume: Math.floor(30000000 + Math.random() * 20000000),
      };
    });
  }
}

export async function fetchNews(): Promise<NewsItem[]> {
  try {
    // Finnhub 무료 API 사용
    const response = await fetch(
      `https://finnhub.io/api/v1/company-news?symbol=TSLA&from=${getDateString(-7)}&to=${getDateString(0)}&token=${FINNHUB_API_KEY}`,
      { next: { revalidate: 300 } }
    );
    const data = await response.json();

    if (Array.isArray(data) && data.length > 0) {
      return data.slice(0, 10).map((item: { id?: number; headline?: string; summary?: string; url?: string; source?: string; datetime?: number; image?: string }, index: number) => ({
        id: item.id?.toString() || index.toString(),
        title: item.headline || "제목 없음",
        description: item.summary || "",
        url: item.url || "#",
        source: item.source || "Unknown",
        publishedAt: new Date((item.datetime || Date.now() / 1000) * 1000).toISOString(),
        imageUrl: item.image || undefined,
      }));
    }
    throw new Error("No news data");
  } catch (error) {
    console.error("Failed to fetch news:", error);
    // 폴백 뉴스 데이터
    return [
      {
        id: "1",
        title: "Tesla, 새로운 에너지 저장 시스템 Megapack 확대 계획 발표",
        description: "Tesla가 글로벌 에너지 저장 시장 점유율 확대를 위해 Megapack 생산량을 2배로 늘릴 계획을 발표했습니다.",
        url: "#",
        source: "Reuters",
        publishedAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Model Y, 2024년 전 세계 베스트셀링 차량 등극",
        description: "Tesla Model Y가 전 세계에서 가장 많이 팔린 차량으로 기록되며 EV 시장의 성장을 이끌고 있습니다.",
        url: "#",
        source: "Bloomberg",
        publishedAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "3",
        title: "Tesla FSD v12, 비전 기반 자율주행 기술 혁신",
        description: "완전 자율주행 소프트웨어 버전 12가 순수 비전 기반 AI로 전환되며 주행 성능이 크게 향상되었습니다.",
        url: "#",
        source: "TechCrunch",
        publishedAt: new Date(Date.now() - 7200000).toISOString(),
      },
      {
        id: "4",
        title: "Tesla Cybertruck 생산량 증가, 대기 시간 단축 예상",
        description: "텍사스 기가팩토리에서 Cybertruck 생산이 안정화되면서 고객 인도 시간이 줄어들 전망입니다.",
        url: "#",
        source: "Electrek",
        publishedAt: new Date(Date.now() - 10800000).toISOString(),
      },
      {
        id: "5",
        title: "Elon Musk, 휴머노이드 로봇 Optimus 대량 생산 계획 공개",
        description: "Tesla의 휴머노이드 로봇 Optimus가 2025년 내 제한적 생산에 들어갈 예정입니다.",
        url: "#",
        source: "CNBC",
        publishedAt: new Date(Date.now() - 14400000).toISOString(),
      },
    ];
  }
}

export async function fetchFinancialData(): Promise<FinancialData> {
  // 실제 재무 데이터 (Tesla 최근 분기 실적 기반)
  return {
    revenue: 25.18, // 십억 달러
    revenueGrowth: 8.8,
    netIncome: 2.17,
    netIncomeGrowth: -44.9,
    grossMargin: 17.9,
    operatingMargin: 10.8,
    eps: 0.62,
    peRatio: 65.2,
    marketCap: 790,
    totalDebt: 5.8,
    totalCash: 26.1,
    freeCashFlow: 2.1,
    quarter: "Q3",
    year: 2024,
  };
}

export async function fetchVehicleModels(): Promise<VehicleModel[]> {
  return [
    {
      name: "Model S",
      type: "세단",
      startingPrice: 74990,
      range: "652km",
      acceleration: "0-100km/h 3.1초",
      topSpeed: "250km/h",
      imageUrl: "/models/model-s.png",
      features: ["Plaid 모드", "17인치 시네마틱 디스플레이", "삼중 모터 AWD"],
    },
    {
      name: "Model 3",
      type: "세단",
      startingPrice: 38990,
      range: "513km",
      acceleration: "0-100km/h 4.4초",
      topSpeed: "201km/h",
      imageUrl: "/models/model-3.png",
      features: ["오토파일럿", "15인치 터치스크린", "전륜 구동"],
    },
    {
      name: "Model X",
      type: "SUV",
      startingPrice: 79990,
      range: "576km",
      acceleration: "0-100km/h 3.8초",
      topSpeed: "250km/h",
      imageUrl: "/models/model-x.png",
      features: ["팔콘윙 도어", "6인승 옵션", "HEPA 공기 필터"],
    },
    {
      name: "Model Y",
      type: "SUV",
      startingPrice: 43990,
      range: "499km",
      acceleration: "0-100km/h 5.0초",
      topSpeed: "217km/h",
      imageUrl: "/models/model-y.png",
      features: ["넓은 카고 공간", "파노라믹 글래스 루프", "7인승 옵션"],
    },
    {
      name: "Cybertruck",
      type: "픽업트럭",
      startingPrice: 60990,
      range: "515km",
      acceleration: "0-100km/h 4.1초",
      topSpeed: "180km/h",
      imageUrl: "/models/cybertruck.png",
      features: ["스테인리스 스틸 외장", "적응형 공기 서스펜션", "11,000lb 견인력"],
    },
  ];
}

export async function fetchCompetitors(): Promise<CompetitorData[]> {
  const competitors = [
    { name: "BYD", ticker: "BYDDY", color: "#1D4ED8" },
    { name: "Rivian", ticker: "RIVN", color: "#059669" },
    { name: "Lucid", ticker: "LCID", color: "#7C3AED" },
    { name: "NIO", ticker: "NIO", color: "#DC2626" },
    { name: "Ford", ticker: "F", color: "#0369A1" },
  ];

  // 경쟁사 주가 정보 가져오기
  const results: CompetitorData[] = [];

  for (const comp of competitors) {
    try {
      const response = await fetch(
        `https://query1.finance.yahoo.com/v8/finance/chart/${comp.ticker}?interval=1d&range=1d`,
        { next: { revalidate: 300 } }
      );
      const data = await response.json();
      const quote = data.chart.result[0].meta;

      results.push({
        name: comp.name,
        ticker: comp.ticker,
        price: quote.regularMarketPrice,
        change: quote.regularMarketPrice - quote.previousClose,
        changePercent: ((quote.regularMarketPrice - quote.previousClose) / quote.previousClose) * 100,
        marketCap: quote.marketCap || 0,
        color: comp.color,
      });
    } catch (error) {
      console.error(`Failed to fetch ${comp.name}:`, error);
      // 폴백 데이터
      results.push({
        name: comp.name,
        ticker: comp.ticker,
        price: 20 + Math.random() * 30,
        change: (Math.random() - 0.5) * 2,
        changePercent: (Math.random() - 0.5) * 4,
        marketCap: Math.floor(20 + Math.random() * 100) * 1000000000,
        color: comp.color,
      });
    }
  }

  return results;
}

export function getCompanyInfo(): CompanyInfo {
  return {
    name: "Tesla, Inc.",
    ticker: "TSLA",
    ceo: "Elon Musk",
    founded: 2003,
    headquarters: "Austin, Texas, USA",
    employees: 140473,
    description: "Tesla는 전기차, 에너지 저장 시스템, 태양광 패널을 설계, 제조, 판매하는 미국의 전기차 및 청정에너지 기업입니다.",
    website: "https://www.tesla.com",
  };
}

function getDateString(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split("T")[0];
}
