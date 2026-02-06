import React, { useMemo } from 'react'

interface Props{
  number:number;
}

function ExpensiveCalculation({number}: Props) {
const result = useMemo (() => {
  console.log ("Expensive Calculations Running....");
  let total = 0;
  for (let i=0; i<1_000_000_000; i++){
total += i % number;
  }
  return total;
},[number]);
return

)



  return (
    <div>ExpensiveCalculation</div>
  )
}

export default ExpensiveCalculation