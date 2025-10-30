import React from "react";
import type { StepProps } from "../types/type";
import "../style/style.css"; // подключим стили

const StepView: React.FC<StepProps> = ({ step, isActive }) => {
  return (
    <div className={`step-container ${isActive ? "active" : ""} ${step.Side}`}>
      <div className="hint">{step.Hint}</div>
      {/* <div className="sum">{step.Sum}</div> */}
    </div>
  );
};

export default StepView;
