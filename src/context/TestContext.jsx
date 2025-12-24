import { createContext, useContext, useState } from "react";

const TestContext = createContext();

export function TestProvider({ children }) {



  

   //  const { count, increment } = useTest();



  // All function ===============
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }
//=========================== 




  return (
    <TestContext.Provider value={{ count, increment }}>
      {children}
    </TestContext.Provider>
  );
}

// custom hook
// eslint-disable-next-line react-refresh/only-export-components
export function useTest() {
  return useContext(TestContext);
}
