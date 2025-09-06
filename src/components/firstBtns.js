export default function FirstBtns({ onReset, onResetLast, onBestBtn }) {
  return (
    <div className="first-btns">
      <button className="firstFloat purple-color" onClick={onBestBtn}>
        ↺
      </button>
      <button className="firstFloat purple-color" onClick={onBestBtn}>
        ←
      </button>
      <button className="firstFloat purple-color" onClick={onResetLast}>
        C
      </button>
      <button className="firstFloat purple-color" onClick={onReset}>
        AC
      </button>
      <button className="firstFloat green-color" onClick={onBestBtn}>
        mc
      </button>
      <button className="firstFloat green-color" onClick={onBestBtn}>
        m+
      </button>
      <button className="firstFloat green-color" onClick={onBestBtn}>
        m-
      </button>
      <button className="firstFloat green-color" onClick={onBestBtn}>
        mr
      </button>
    </div>
  );
}
