import React from 'react'

interface Props{
  count: number;
  onIncrement: () => void;
}
function counter({count, onIncrement }: Props) {
  return (
    <div>
      <p>count: {count} </p>
      <button onClick={onIncrement}>Increment</button>
    </div>
  )
}

export default React.memo(counter);