import { useState }from 'react';

export default function Counter() {
    const [count, setCount] = useState(0);
    function interact() {
        setCount(count + 1);
    }
    function decrement() {
        setCount(count - 1);
    }

  return (
    <div>
       <h1>Contact value is : {count}</h1>
       <button onClick={interact}>interact</button>
       <button onClick={decrement}>decrement</button>
    </div>
  );
}

