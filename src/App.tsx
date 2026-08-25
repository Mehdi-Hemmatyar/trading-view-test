import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import TradingViewChart, { type HistoryDataType } from './components/TradingViewChart'
import axios from 'axios'
import type { CandlestickData, UTCTimestamp } from 'lightweight-charts'
import _ from 'lodash'

function App() {
const [initialData , setInitialData] = useState<CandlestickData[]>([])

  const getInitialData = async () => {
    try {
      const res = await axios.get<HistoryDataType>(
        "https://dashboard-api.tgju.org/v1/tv2/history?symbol=geram18&resolution=1D&from=1786697804&to=1787561804",
      );
      const { data } = res;

      const historyData: CandlestickData[] = data.t.map((time, i) => ({
        time: time as UTCTimestamp,
        open: data.o[i],
        high: data.h[i],
        low: data.l[i],
        close: data.c[i],
      }));

      const orderedHistoryData = _.sortedUniqBy(historyData , (item)=>item.time)
      setInitialData(orderedHistoryData)
    } catch (error) {
      console.log(error);
    }
  };


  useEffect(()=>{
    getInitialData()
  },[])
  return (
    <>
      <section id="center">
        <TradingViewChart data={initialData} />
      </section>

      <section id="spacer"></section>
    </>
  )
}

export default App
