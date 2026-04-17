import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// function MissedGoal() {
//   return <h1>MISSED!</h1>;
// }

// function MadeGoal() {
//   return <h1>Goal!</h1>;
// }

// function Goal(props) {
//   const isGoal = props.isGoal;
//   if (isGoal) {
//     return <MadeGoal/>;
//   }
//   return <MissedGoal/>;
// }

// createRoot(document.getElementById('root')).render(
//   <Goal isGoal={false} />
// );



// function MyCars() {
//   const cars = ["farari", "toyato"]
//   return (
//     <ul>
//       {cars.map((car) => <li>{car}</li>)}
//     </ul>
//   )
// }
// createRoot(document.getElementById('root')).render(
//   <MyCars />
// )


// react form

import { useState } from 'react';

// function MyForm() {
//   const [name, setName] = useState("");

//   function handleChange(e) {
//     setName(e.target.value);
//   }

//   return (
//     <form>
//       <label>
//         Enter your Name: 
//         <input
//         type="text" value={name} onChange={handleChange}></input>
//       </label>
//       <p>current value: {name}</p>
//     </form>
//   )
// }
// createRoot(document.getElementById('root')).render(
//   <MyForm />
// )


function MyForm() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values, [name]:value})) 
  }

  return (
    <form>
      <label>
        Enter your first name: 
      </label>
      <input type="text" onChange={handleChange} value={inputs.firstName} name="firstname">
      </input>

      <label>
        Enter your last name:
      </label>
      <input type="text" onChange={handleChange} value={inputs.lastName} name="lastname"></input>

      <p>first name: {inputs.firstname} and last name: {inputs.lastname}</p>
    </form>
  )
}
createRoot(document.getElementById('root')).render(
  <MyForm />
)