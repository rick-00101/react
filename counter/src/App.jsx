import { useState } from "react"

function App() {
  
  const [count , setCount]=useState(0)
  

  function increase(){
    setCount(count+1)
    if(count===20){
      setCount(20)
    }

  }
  function decrease(){

    setCount(count-1)
    if(count===0){
      setCount(0)

    }

  }


  return (
    <>
      <h1>Counter {count}</h1>
      <button onClick={increase}>increase {count}</button>
      <br/>
      <button onClick={decrease}>decrease {count}</button>

    </>
  )
}

export default App

/*
things to rember set(whatever) is a function
every thime count/useState element changes react responds automatically 
*/