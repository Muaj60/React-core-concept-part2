import { useState } from "react"

export default function Bowler(){
    const BowlerStyle={border:'2px solid yellow'}
    const [over,setOver] =useState(0)
    const handleOver=()=>{
    const Over=over+1;
    setOver(Over)
   
    }
    return(
        <div style={BowlerStyle}>
            <button onClick={handleOver}>ball:{over}</button>
           
            {
                over==6 && <h3>Over Complete</h3>
            }
            <h2>Out:</h2>
        </div>
    )
}