import { useState } from 'react';
import { Button } from '@/components/atoms/inputs';
export function CounterButton() {
  const [count, setCount] = useState(0);

  return <Button onClick={() => setCount((count) => count + 1)}>Count is {count}</Button>;
}
