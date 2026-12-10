//import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { increment, decrement, reset } from "../Features/Counter/counterSlice";

function Counter() {
  const [count, setCount] = useState(0);
  // const count = useSelector(
  //   (state) => state.counter.count
  // );

  // const dispatch = useDispatch();

  return (
    <div>
      <h1>{count}</h1>
      <button
        onClick={() =>
          setCount((prev) => prev + 1)
        }
      >
        +
      </button>
      {/* <button
        onClick={() =>
          setCount((prev) => prev - 1)
        }
      >
        -
      </button>
      <button
        onClick={() =>
          setCount(0)
        }
      >
        Reset
      </button> */}
    </div>
  );
}

export default Counter;