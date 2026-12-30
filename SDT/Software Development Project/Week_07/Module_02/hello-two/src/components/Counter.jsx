import { useEffect, useState, useRef } from "react";
import Count from "./Count";
const Counter = () => {
  const [counter, setCounter] = useState(0);
  // console.log(counter, "counter");
  const [renderCount, setRenderCount] = useState(0);
  const skipRenderCountUpdate = useRef(false);

  useEffect(() => {
    if (skipRenderCountUpdate.current) {
      skipRenderCountUpdate.current = false;
      return;
    }

    skipRenderCountUpdate.current = true;
    setRenderCount((previousCount) => previousCount + 1);
  }, []);

  // console.log(renderCount, "renderCount");

  useEffect(() => {
    document.title = "counter";
  });
  const counterHandler = () => {
    // updator function if need previous value and work
    // setCounter((previousValue) => previousValue+1)
    // setCounter((previousValue) => previousValue+1)
    // setCounter((previousValue) => previousValue+1)
    setCounter(counter + 1);
  };
  const handleBtnClick = () => {
    console.log(inputRef.current.value);
  };
  const inputRef = useRef(null);
  return (
    <div className="counter">
      <h2>render count: {renderCount.current}</h2>

      <button onClick={() => counter > 0 && setCounter(counter - 1)}>
        Decrement
      </button>
      <Count counter={counter} />
      <button onClick={() => counterHandler()}>Increment</button>
      <input ref={inputRef} type="text" />
      <button onClick={handleBtnClick}>Click</button>
    </div>
  );
};

export default Counter;
