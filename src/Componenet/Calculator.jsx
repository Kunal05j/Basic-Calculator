import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");
  const [memory, setMemory] = useState(0);

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        
        let result = eval(input);
        if (!isFinite(result)) {
          setInput("Error");
        } else {
          setInput(result.toString());
        }
      } catch {
        setInput("Error");
      }
    } else if (value === "√") {
      try {
        let result = Math.sqrt(eval(input || "0"));
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "%") {
      try {
        let result = eval(input) / 100;
        setInput(result.toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "M+") {
      try {
        
        setMemory(memory + eval(input || "0"));
      } catch {
        setInput("Error");
      }
    } else if (value === "M-") {
      try {
       
        setMemory(memory - eval(input || "0"));
      } catch {
        setInput("Error");
      }
    } else if (value === "MR") {
      setInput(input + memory.toString());
    } else if (value === "MC") {
      setMemory(0);
    } else {
      setInput(input + value);
    }
  };

  const handleKeyPress = (event) => {
    if ((/[0-9+\-*/.]/).test(event.key)) {
      setInput(input + event.key);
    } else if (event.key === "Enter") {
      handleClick("=");
    } else if (event.key === "Backspace") {
      setInput(input.slice(0, -1));
    }
  };

  return (
    <div
      className="calculator"
      tabIndex="0"
      onKeyDown={handleKeyPress}
    >
      <div className="display">{input || "0"}</div>

      <div className="buttons">
       
        <button onClick={() => handleClick("MC")}>MC</button>
        <button onClick={() => handleClick("MR")}>MR</button>
        <button onClick={() => handleClick("M+")}>M+</button>
        <button onClick={() => handleClick("M-")}>M-</button>

        
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("/")}>÷</button>

        
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("*")}>×</button>

        
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("-")}>−</button>

        
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={() => handleClick("=")}>=</button>
        <button onClick={() => handleClick("+")}>+</button>

        
        <button onClick={() => handleClick("√")}>√</button>
        <button onClick={() => handleClick("%")}>%</button>
        <button className="clear" onClick={() => handleClick("C")}>C</button>
      </div>
    </div>
  );
}

export default Calculator;
