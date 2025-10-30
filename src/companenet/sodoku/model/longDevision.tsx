import type { Step } from "../types/type";

const generateLongDivisionSteps = (dividend: number, divisor: number)=> {
  const steps: Step[] = [];
  let dividendStr = dividend.toString();
  let carry = 0;
  let resultDigits: number[] = [];

  for (let i = 0; i < dividendStr.length; i++) {
    carry = carry * 10 + parseInt(dividendStr[i]);
    
    if (carry >= divisor) {
      const quotient = Math.floor(carry / divisor);
      const product = quotient * divisor;
      const remainder = carry - product;

      // Шаг деления
      steps.push({
        Id: steps.length,
        D1: carry,
        D2: divisor,
        // CarryIn: 0,
        Sum: quotient,
        CarryOut: remainder,
        Hint: `Раздели ${carry} на ${divisor}`,
        Side: "right",
      });

      // Шаг умножения
      steps.push({
        Id: steps.length,
        D1: quotient,
        D2: divisor,
        // CarryIn: 0,
        Sum: product,
        CarryOut: remainder,
        Hint: `Умножь ${quotient} на ${divisor}`,
        Side: "left",
      });

      // Шаг вычитания
      steps.push({
        Id: steps.length,
        D1: carry,
        D2: product,
        // CarryIn: 0,
        Sum: remainder,
        CarryOut: remainder,
        Hint: `Вычти ${product} из ${carry}`,
        Side: "left",
      });

      carry = remainder;
      resultDigits.push(quotient);
    } else if (resultDigits.length > 0) {
      // Спуск следующей цифры
      const newCarry = carry * 10 + parseInt(dividendStr[i + 1] || "0");
      steps.push({
        Id: steps.length,
        D1: carry,
        D2: 0,
        // CarryIn: 0,
        Sum: newCarry,
        CarryOut: newCarry,
        Hint: `Спусти цифру ${dividendStr[i + 1]} вниз`,
        Side: "left",
      });
    }
  }

  return {
    Steps: steps,
    ResultDigitCount: resultDigits.length,
    Numbers: [dividend, divisor],
    MathOperation: 3,
    correctAnswer: dividend / divisor
  };
}

export default generateLongDivisionSteps
