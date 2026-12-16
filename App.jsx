import './App.css'
import {useState} from 'react'

function App(){
 const [small, setSmall] = useState("Hello React")
  return(
    <div className='container'>
    <h1>Text Case Converter</h1>

    <input type="text" onChange={(e)=>
     setSmall( e.target.value)}/>
      
        <div className="buttons">
    <button onClick={()=> setSmall(small.toUpperCase())}>UPPERCASE</button>
    <button onClick={()=> setSmall(small.toLowerCase())}>lowercase</button>
    </div>
      

    <h2 className='result-heading'>Result:</h2>
        <p className='result'>
          {small}
        </p>

    </div>
  )
}
export default App