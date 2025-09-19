import { useState } from 'react'
import './App.css'

function App() {
  
  const [color,setColor] =  useState("olive")

  return (
    <div className='w-full h-screen duration-200  style={{
    boxShadow:
      "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
  }}
  >'
    style={{
      backgroundColor: color
    }}
    >
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'style={{
    boxShadow:
      "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
  }}
  >
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'style={{
    boxShadow:
      "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
  
}}>
         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "red"}} onClick={()=>setColor("red")}>
          Red
         </button>
         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "yellow"}} onClick={()=>setColor("yellow")}>
          Yellow
         </button>
         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "blue"}} onClick={()=>setColor("blue")}>
          Blue
         </button>
         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "pink"}} onClick={()=>setColor("pink")}>
          Pink
         </button>
         <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "purple"}} onClick={()=>setColor("purple")}>
          Purple
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "orange"}} onClick={()=>setColor("orange")}>
          Orange
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "green"}} onClick={()=>setColor("green")}>
          Green
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "brown"}} onClick={()=>setColor("brown")}>
          Brown
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "skyblue"}} onClick={()=>setColor("skyblue")}>
          Skyblue
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "black"}} onClick={()=>setColor("black")}>
          Black
         </button>
          <button className='outline-none px-4 py-1 rounded-full text-white shadow-lg' style={{backgroundColor: "hotpink"}} onClick={()=>setColor("hotpink")}>
          Hotpink
         </button>
         <button className='outline-none px-4 py-1 rounded-full text-black shadow-lg' style={{backgroundColor: "white"}} onClick={()=>setColor("white")}>
          White
         </button>
         
      </div>
      </div>
    </div>
  )
}

export default App