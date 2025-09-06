import { useState } from "react";
import Input from "./components/Input";
import FirstBtns from "./components/firstBtns";
import SecondBtns from "./components/secondBtns";

export default function Calc() {
  const [output, setOutput] = useState("0");

  const [result, setResult] = useState("");

  function handleClick(value) {
    if (output === "0") {
      if (value === "0") {
        return;
      } else if (value === ".") {
        setOutput("0.");
        return;
      } else {
        setOutput(value);
        return;
      }
    }

    setOutput(output + value);
  }

  function handleReset() {
    setOutput("0");
    setResult("");
  }

  function handleResetLast() {
    const newOutput = output.slice(0, -1);
    setOutput(newOutput === "" ? "0" : newOutput);
    setResult("");
  }

  function handleDot() {
    let lastChar = output.slice(-1);
    if (!isNaN(lastChar) && lastChar !== " ") handleClick(".");
  }

  function handleKey(key) {
    let lastChar = output.slice(-1);

    if (!isNaN(lastChar) && lastChar !== " ") {
      setOutput(output + key);
      return;
    }

    if (
      lastChar === "+" ||
      lastChar === "-" ||
      lastChar === "÷" ||
      lastChar === "×" ||
      lastChar === ""
    ) {
      let newOutput = output.slice(0, -1);
      setOutput(newOutput + key);
      return;
    }
  }

  function handleRaise() {
    setOutput(`(${output})^2`);
    let resRaise = output * output;
    setResult(` = ${resRaise}`);
  }

  function handleDivide() {
    setOutput(`(1/(${output}))`);
  }

  function handleMinus() {
    setOutput(`-(${output})`);
  }

  function getResult() {
    try {
      const expression = output.replace(/÷/g, "/").replace(/×/g, "*");
      const value = new Function(`return (${expression})`)();
      setResult(` = ${value}`);
    } catch {
      setResult(" = Error");
    }
  }

  function handleSqrt() {
    try {
      const expression = output.replace(/÷/g, "/").replace(/×/g, "*");
      const value = new Function(`return (${expression})`)();
      let res = Math.sqrt(value);
      setOutput(`√(${output})`);
      setResult(` = ${res}`);
    } catch {
      setResult(" = Error");
    }
  }

  function handleBestBtn() {
    setOutput("Why you use this btn?");
  }

  return (
    <div className="main-container">
      <Input output={output} result={result} />
      <div className="panel-container">
        <FirstBtns
          onReset={handleReset}
          onResetLast={handleResetLast}
          onBestBtn={handleBestBtn}
        />
        <SecondBtns
          onClick={handleClick}
          onDot={handleDot}
          onKey={handleKey}
          onRaise={handleRaise}
          onDivide={handleDivide}
          onMinus={handleMinus}
          onResult={getResult}
          onSqrt={handleSqrt}
        />
      </div>
    </div>
  );
}
