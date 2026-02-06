import { Button } from "@/components/ui/button"
import { initialItems } from "./lib/utils";
import { useMemo, useState } from "react";

function App() {
const [count,setCount] = useState(0);
const [items] = useState (initialItems);

const selectedItem = useMemo(() => {
  return items.find((item) => item.selectedItem);
}, [items]);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center">
      <h1 className="text-2xl font-hold">
        count:<span className="text-blue-500">{count}</span> </h1>
        <h2 className="text-lg font-semibold">
selected Item ID: {""}
<span className="text-green-500">{selectedItem?.id}</span>
        </h2>
      <Button 
      className="bg-blue-500 hover:bg-green-500 cursor-pointer"
      onClick={() => setCount(count + 1)}
      >
        click me
      </Button>
    </div>
  )
}

export default App