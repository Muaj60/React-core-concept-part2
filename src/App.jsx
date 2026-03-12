
import './App.css'
import Counter from './Counter'
import Bowler from './Bowler'
function App() {
  function handleClick(){
    alert('clicked')
  }
 const handleClick3=()=>{
  alert('3rd Clicked')
 }

 const handleAdd=(num)=>{
  const newNumber=num+20;
  alert(newNumber)
 }
  return (
    <>
      
      <h1>Vite + React</h1>
      
      <Bowler></Bowler>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){
        alert('2nd Clicked')
      }}>Click Me</button>
     
      <button onClick={handleClick3}>Clicked Here</button>
      <button onClick={()=>alert("4th Clicked")}>Clicked Here</button>
      <button onClick={()=>handleAdd(20)}>Clicked 5</button>
    </>
  )
}

export default App
