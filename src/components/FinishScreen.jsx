function FinishScreen({ points, maxPossibleValue }) {
  const percentage = (points / maxPossibleValue) * 100;
  return (
    <p className="result">
      You Scored <strong>{points}</strong> out of {maxPossibleValue} (
      {Math.ceil(percentage)}%)
    </p>
  );
}

export default FinishScreen;
