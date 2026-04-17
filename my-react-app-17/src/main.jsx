import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useState, useEffect } from 'react';

function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((count)=> count + 1);
    }, 1000);
  });

  return <h1> count: {count}</h1>
}
createRoot(document.getElementById('root')).render(
  <Timer />
)