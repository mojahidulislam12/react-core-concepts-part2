import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [four, setFour] = useState(0);
  const [ball, setBall] = useState(0);

  const handleSingal = () => {
    const updateRuns = runs + 1;
    setRuns(updateRuns);
    const updateBall = ball + 1;
    setBall(updateBall);
  };
  const handleFour = () => {
    const updateRuns = runs + 4;
    const updateFour = four + 1;
    const updateBall = ball + 1;
    setBall(updateBall);
    setRuns(updateRuns);
    setFour(updateFour);
  };
  return (
    <div>
      {ball == 6 && <p>Over</p>}
      <h3>Players: Bangla Batsman</h3>
      <p>Bolls:{ball}</p>
      <p>Four:{four}</p>
      <h1>Score:{runs}</h1>
      <button onClick={handleSingal}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button>Six</button>
    </div>
  );
}
