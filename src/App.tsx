// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import type { Step } from './companenet/sodoku/types/type';
import LongDivisionVisual from './companenet/sodoku/ui/step'

const  App=()=>  {
const steps: Step[] = [
  { Id: 0, D1: 63, D2: 35, Sum: 1, CarryOut: 28, Hint: "Раздели 63 на 35", Side: "right" },
  { Id: 1, D1: 1, D2: 35, Sum: 35, CarryOut: 28, Hint: "Умножь 1 на 35", Side: "left" },
  { Id: 2, D1: 63, D2: 35, Sum: 28, CarryOut: 28, Hint: "Вычти 35 из 63", Side: "left" },
  { Id: 3, D1: 28, D2: 0, Sum: 280, CarryOut: 280, Hint: "Спусти цифру 0 вниз", Side: "left" },
  { Id: 4, D1: 280, D2: 35, Sum: 8, CarryOut: 0, Hint: "Раздели 280 на 35", Side: "right" },
  { Id: 5, D1: 8, D2: 35, Sum: 280, CarryOut: 0, Hint: "Умножь 8 на 35", Side: "left" },
  { Id: 6, D1: 280, D2: 280, Sum: 0, CarryOut: 0, Hint: "Вычти 280 из 280", Side: "left" },
];


  return (
    <>
      <LongDivisionVisual dividend={630} divisor={35}  steps={steps}/>

    </>
  )
}

export default App
