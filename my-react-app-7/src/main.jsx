import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// function Car() {
//   return (
//     <h1 className="myclass">Hello World</h1>
//   )
// }

// Expression as Attributes
function Car() {
  const x = "myclass";
  return (
    <h1 className='myclass'>Hello Javascript</h1>
  )
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Car />
  </StrictMode>
)
// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
