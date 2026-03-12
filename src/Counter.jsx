import { useState } from "react"

export default function Counter(){
    const counterStyle={border:'2px solid green'}

   const [count,setCount]=useState(0)

   const handleAdd=()=>{
   const newClick=count+1;
    setCount(newClick);
   }
    return(
        <div style={counterStyle}>
            <h3>Count:{count}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}