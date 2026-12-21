"use client";

import { useEffect, useRef } from "react";
import { createChart, AreaSeries } from "lightweight-charts";

export default function CryptoChart({ data }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = createChart(chartRef.current, {
      width: chartRef.current.clientWidth,
      height: 400,

      layout: {
        background: { color: "transparent" },
        textColor: "#888",
      },

      grid: {
        vertLines: { color: "#4242423b" },
        horzLines: { color: "#4242423b" },
      },

      rightPriceScale: {
        borderVisible: false,
      },

      timeScale: {
        borderVisible: false,
      },
    });

    const areaSeries = chart.addSeries(AreaSeries, {
      lineColor: "#10b981",
      topColor: "rgba(16, 185, 129, 0.25)",
      bottomColor: "rgba(16, 185, 129, 0)",
      lineWidth: 2,
    });

    const chartData = data.map(([timestamp, price]) => ({
      time: timestamp / 1000,
      value: price,
    }));

    areaSeries.setData(chartData);

    chart.timeScale().fitContent();

    return () => chart.remove();
  }, [data]);

  return (
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: "400px",
      }}
    />
  );
}
