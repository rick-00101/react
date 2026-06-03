
import { useState } from "react"
function App() {

  const [color , setColor]=useState('red')
  
  return (
    <>
    <div className="h-screen w-screen " 
          style={{
        backgroundColor : color
      }}
    >
      <div className=" flex justify-between bg-white p-4  ">

    <button  className=" border border-2 " onClick={()=>setColor('black')}>black</button>

    <button className=" border border-2" onClick={()=>setColor('blue')}>blue</button>

    <button className=" border border-2" onClick={()=>setColor('olive')}>blue</button>

      


      </div>
    </div>
  

    </>
  )
}

export default App
