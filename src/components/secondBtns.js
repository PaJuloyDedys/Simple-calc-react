export default function SecondBtns({
  onClick,
  onDot,
  onKey,
  onRaise,
  onDivide,
  onMinus,
  onResult,
  onSqrt,
}) {
  return (
    <div className="second-btns">
      <button className="secondFloat blue-color" onClick={() => onClick("7")}>
        7
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("8")}>
        8
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("9")}>
        9
      </button>
      <button className="secondFloat grey-color" onClick={() => onKey("÷")}>
        ÷
      </button>
      <button className="secondFloat grey-color" onClick={onSqrt}>
        √
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("4")}>
        4
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("5")}>
        5
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("6")}>
        6
      </button>
      <button className="secondFloat grey-color" onClick={() => onKey("×")}>
        ×
      </button>
      <button className="secondFloat grey-color" onClick={onRaise}>
        x^2
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("1")}>
        1
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("2")}>
        2
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("3")}>
        3
      </button>
      <button className="secondFloat grey-color" onClick={() => onKey("-")}>
        -
      </button>
      <button className="secondFloat grey-color" onClick={onDivide}>
        1/x
      </button>
      <button className="secondFloat blue-color" onClick={() => onClick("0")}>
        0
      </button>
      <button className="secondFloat grey-color" onClick={onDot}>
        .
      </button>
      <button className="secondFloat grey-color" onClick={onMinus}>
        ±
      </button>
      <button className="secondFloat grey-color" onClick={() => onKey("+")}>
        +
      </button>
      <button className="secondFloat red-color" onClick={onResult}>
        =
      </button>
    </div>
  );
}
