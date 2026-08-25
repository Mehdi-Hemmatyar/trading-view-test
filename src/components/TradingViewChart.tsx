import axios from "axios";
import {
  CandlestickSeries,
  ColorType,
  createChart,
  type CandlestickData,
  type UTCTimestamp,
} from "lightweight-charts";
import { useEffect, useMemo, useRef, useState } from "react";

export type HistoryDataType = {
  c: number[];
  h: number[];
  l: number[];
  o: number[];
  t: number[];
};

const TradingViewChart = ({data} : {data : CandlestickData[]}) => {
  const chartContainerRef = useRef<HTMLDivElement>(null);


  useEffect( () => {
    const chart = createChart(chartContainerRef.current!, {
      layout: {
        attributionLogo: false,
      },
      autoSize: true,
    });
    chart.timeScale().fitContent();

    const newSeries = chart.addSeries(CandlestickSeries);
    newSeries.setData(data);

    const handleResize = () => {
      chart.applyOptions({ width: chartContainerRef.current!.clientWidth , height : 740 });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);

      chart.remove();
    };
  }, [data]);

  return <div ref={chartContainerRef} id="chart"></div>;
};

export default TradingViewChart;
