import React, { useState } from "react";
import type { LongDivisionProps } from "../types/type";


const LongDivisionVisual = ({ dividend, divisor, steps }: LongDivisionProps) => {
  const [activeStep, setActiveStep] = useState(0);

  const step = steps[activeStep];

  return (
    <div style={{ fontFamily: "monospace", margin: 20 }}>
      {/* Классическое деление */}
      <div style={{ display: "flex", alignItems: "flex-start" }}>
        <div style={{ textAlign: "right", marginRight: 4, fontSize: 24 }}>
          {dividend}
        </div>
        <div style={{ borderTop: "2px solid black", paddingLeft: 8, fontSize: 24 }}>
          {divisor}
        </div>
      </div>

      {/* Визуализация текущего шага */}
      <div style={{
        marginTop: 20,
        padding: 8,
        backgroundColor: "#fffae6",
        borderRadius: 4
      }}>
        <div style={{ fontWeight: "bold", marginBottom: 4 }}>Текущий шаг:</div>
        <div style={{ fontSize: 20 }}>
          {step.Side === "right" ? "→ " : ""}
          {step.Sum}
        </div>
        <div style={{ marginTop: 4, color: "#555" }}>{step.Hint}</div>
      </div>

      {/* Кнопка для следующего шага */}
      <button
        style={{ marginTop: 10, padding: "6px 12px", fontSize: 16 }}
        onClick={() =>
          setActiveStep((prev) => Math.min(prev + 1, steps.length - 1))
        }
      >
        Следующий шаг
      </button>
    </div>
  );
};

export default LongDivisionVisual;
