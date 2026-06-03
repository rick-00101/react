 import { useState } from "react"
 export default function App(){
  const [pass , setPass]=useState('cbeibvesb')

  const ranpass=()=>{
    const random=Math.random().toString()
    setPass(random)
    console.log(pass)
  }
  
  return(
    <>
    <div className="h-screen w-screen  bg-slate-300 p-4">
      <h1 className=" text-white text-4xl  flex justify-center text-center"> Password Manager</h1>
      <div className="flex text-center justify-center ">
        <input className="bg-white mr-4" type="text" value={pass} onChange={e => setPass(e.target.value)} />
        <button className="border rounded p-4" onClick={ranpass}>create</button>
      </div>
      
    </div>
    
    </>
  )
}

