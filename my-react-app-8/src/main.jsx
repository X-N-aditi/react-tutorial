import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


// if-else statement
function Fruit() {
  const x = 5;
  let y = "Apple";
  if (x < 10) {
    y = "Banana";
  }

  return (
    <h1>{y}</h1>
  );
}


// ternary expression
// function MoodCheck() {
//   const happy = true;

//   return (
//     <h1>
//       { happy? 1:0 }
//     </h1>
//   );
// }

createRoot(document.getElementById('root')).render(
  <Fruit />
);

                 