import { useState, useContext, useMemo, createContext } from "react";

const UserContext = createContext();

function Child() {
  const user = useContext(UserContext);
  return <h2>{user.name}</h2>;
}

function CounterError() {
  const [count, setCount] = useState(0);

  const user = {
  name: "Mack"
  };

  const value = useMemo(() => {
    return user;
  }, [user]); // issue 1

  return (
    <UserContext.Provider value={value}>
      <Child />

      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </UserContext.Provider>
  );
}

export default CounterError;