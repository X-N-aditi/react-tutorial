import { createRoot } from 'react-dom/client'
import { useState } from 'react'

function FavColor() {
  const [color, setColor] = useState("red");

  return <h1>My favorite color is {color}!</h1>
}

createRoot(document.getElementById('root')).render(
  <FavColor />
)