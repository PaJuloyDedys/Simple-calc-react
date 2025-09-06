export default function Input({ output, result }) {
  return (
    <div className="input-container">
      <label>
        {output}
        <span className="result">{`${result}`}</span>
      </label>
    </div>
  );
}
