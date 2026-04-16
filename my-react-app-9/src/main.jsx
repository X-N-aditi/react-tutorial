import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// function component
// function Car() {
//   return (
//     <h2>Hi, i am car</h2>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <Car />
//   </StrictMode>
// )


//---------------------------------------------------------------------------
// component with props
// function Car(props) {
//   return (
//     <h2>I am a {props.color} Car!</h2>
//   )
// }

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <Car color="red" />
//   </StrictMode>
// )


//-------------------------------------------------------------------------------
// components in components
function Car() {
  return (
    <h1>Hello i am car</h1>
  );
}
function Garage() {
  return (
    <>
      <h2>Hello car is in garage</h2>
      <Car />
    </>
  );
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    < Garage />
  </StrictMode>
)


