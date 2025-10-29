import { Route,Router } from 'react-router-dom'
import './App.css'
import { useState } from 'react'

function App() {

  const [bgColor,setBgColor] = useState({height:'100vh' ,backgroundColor:''})
  

  const colorChange=(btnColor)=>{
    setBgColor({height:'100vh' ,backgroundColor:btnColor})    
  }

  return (

      <div style={bgColor} className='d-flex justify-content-center align-items-center flex-column'>
        <h2>Background Color Changer</h2>
        <div className='my-3'>
          <button onClick={()=>colorChange('white')} className='btn bg-dark text-white me-3'>White</button>
          <button onClick={()=>colorChange('#8B0000')} className='btn bg-dark text-danger me-3'>Red</button>
          <button onClick={()=>colorChange('#008B46')} className='btn bg-dark text-success me-3'>Green</button>
          <button onClick={()=>colorChange('#00468B')} className='btn bg-dark text-primary me-3'>Blue</button>
        </div>

      </div>
    
  )
}

export default App
