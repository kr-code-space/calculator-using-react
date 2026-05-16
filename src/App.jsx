import { useState } from "react";
import "./App.css";

function Calculator() {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr]       = useState("");
  const [operand, setOperand] = useState(null);
  const [operator, setOp]     = useState(null);
  const [waitNext, setWait]   = useState(false);

  function handleDigit(d) {
    if (waitNext) {
      setDisplay(d);
      setWait(false);
    } else {
      setDisplay(display === "0" ? d : display + d);
    }
  }

  function handleDot() {
    if (waitNext) { setDisplay("0."); setWait(false); return; }
    if (!display.includes(".")) setDisplay(display + ".");
  }

  function handleOp(op) {
    const cur = parseFloat(display);
    if (operand !== null && !waitNext) {
      const res = calculate(operand, cur, operator);
      setDisplay(String(res));
      setExpr(String(res) + " " + op);
      setOperand(res);
    } else {
      setExpr(display + " " + op);
      setOperand(cur);
    }
    setOp(op);
    setWait(true);
  }

  function calculate(a, b, op) {
    if (op === "+") return parseFloat((a + b).toFixed(10));
    if (op === "−") return parseFloat((a - b).toFixed(10));
    if (op === "×") return parseFloat((a * b).toFixed(10));
    if (op === "÷") return b === 0 ? "Error" : parseFloat((a / b).toFixed(10));
    return b;
  }

  function handleEquals() {
    if (operator === null || operand === null) return;
    const cur = parseFloat(display);
    const res = calculate(operand, cur, operator);
    setExpr(expr + " " + display + " =");
    setDisplay(String(res));
    setOperand(null);
    setOp(null);
    setWait(true);
  }

  function handleClear() {
    setDisplay("0"); setExpr(""); setOperand(null); setOp(null); setWait(false);
  }

  return (
    <div className="calculator">
      <div className="display">
        <div className="expr">{expr}</div>
        <div className="value">{display}</div>
      </div>
      <div className="buttons">
        <button className="btn-clear" onClick={handleClear}>C</button>
        <button className="btn-op" onClick={() => setDisplay(String(parseFloat(display) * -1))}>+/−</button>
        <button className="btn-op" onClick={() => setDisplay(String(parseFloat(display) / 100))}>%</button>
        <button className="btn-op" onClick={() => handleOp("÷")}>÷</button>

        {[7,8,9].map(n => <button key={n} onClick={() => handleDigit(String(n))}>{n}</button>)}
        <button className="btn-op" onClick={() => handleOp("×")}>×</button>

        {[4,5,6].map(n => <button key={n} onClick={() => handleDigit(String(n))}>{n}</button>)}
        <button className="btn-op" onClick={() => handleOp("−")}>−</button>

        {[1,2,3].map(n => <button key={n} onClick={() => handleDigit(String(n))}>{n}</button>)}
        <button className="btn-op" onClick={() => handleOp("+")}>+</button>

        <button className="btn-zero" onClick={() => handleDigit("0")}>0</button>
        <button onClick={handleDot}>.</button>
        <button className="btn-eq" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}

export default Calculator;