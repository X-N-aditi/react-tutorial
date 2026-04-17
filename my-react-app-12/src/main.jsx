import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// props
// function Car(props) {
//   return (
//     <h2> Car brand is {props.brand}</h2>
//   )
// } 
// createRoot(document.getElementById('root')).render(
//   <Car brand="ford" />
// )


// we can use myObj instead of props
// function Car(myObj) {
//   return (
//     <h1> car color is {myObj.color}</h1>
//   )
// }
// createRoot(document.getElementById('root')).render(
//   <Car color="orange"/>
// )


// passing multiple properties
// function Car(myObj) {
//   return (
//     <h1> car color is {myObj.color} and {myObj.brand} with {myObj.price}</h1>
//   )
// }
// createRoot(document.getElementById('root')).render(
//   <Car color="orange" brand="Ford" price="12345678"/>
// )



// function Car(myObj) {
//   return (
//     <h1> car color is {myObj.color}</h1>
//   )
// }
// let x = "orange"
// createRoot(document.getElementById('root')).render(
//   <Car color={x}/>
// )


// array as props
// function Car(myObj) {
//   return (
//     <h1> car color is {myObj.color}</h1>
//   )
// }
// let x = ["orange", "brown", "black"]
// createRoot(document.getElementById('root')).render(
//   <Car color={x}/>
// )


// function Car(myObj) {
//   return (
//     <h1> car color is {myObj.color[0]} , {myObj.color[1]}, {myObj.color[2]}</h1>
//   )
// }
// let x = ["orange", "brown", "black"]
// createRoot(document.getElementById('root')).render(
//   <Car color={x}/>
// )



// destructing in props
function Car({model, price, ...rest}) {
  return (
    <h2> car {model},  {price}, {rest.color} </h2>
  );
}
createRoot(document.getElementById('root')).render(
  <Car model="ford" price="1343556" color="blue"/>
)