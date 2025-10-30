// export interface Step {
//   Id: number;
//   D1: number;        // текущая часть делимого
//   D2: number;        // делитель или промежуточное умножение
//   CarryIn: number;   // остаток с предыдущего шага
//   Sum: number;       // результат операции (деление/умножение/вычитание)
//   CarryOut: number;  // остаток после операции
//   Hint: string;      // подсказка для ученика
//   Side: "left" | "right"; // где показывать результат
// }

export interface StepProps {
  step: Step;
  isActive: boolean;
}

// export interface LongDivisionProps {
//   dividend: number;
//   divisor: number;
// }

export interface Step {
  Id: number;
  D1: number;
  D2: number;
  Sum: number;
  CarryOut: number;
  Hint: string;
  Side: "left" | "right";
}

export interface LongDivisionProps {
  dividend: number;
  divisor: number;
  steps: Step[];
}
