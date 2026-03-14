import "./App.css";
import Batsman from "./Batsman";
import Counter from "./Counter";

function App() {
  function handleClick() {
    alert("I am clicked");
  }
  const handleClick2 = () => {
    alert("Click 2");
  };
  const handleClick3 = (num) => {
    const newNum = num + 10;
    alert(newNum);
  };
  return (
    <>
      <h1 className="Get-started">Get started</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick} className="btn">
        Click me
      </button>
      <br />
      <button onClick={handleClick2} className="btn">
        Click me2
      </button>

      <br />
      <button onClick={() => handleClick3(10)} className="btn">
        Click me3
      </button>
    </>
  );
}

export default App;
