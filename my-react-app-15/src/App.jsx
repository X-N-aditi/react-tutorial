import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Home() {
  return <h1>home</h1>
}

function About() {
  return <h1>about</h1>
}

function SignIn_SignUp() {
  return <h1>SignIn/Signup</h1>
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | {" "}
        <Link to="/about">About</Link> | {" "}
        <Link to="/signin-up">SignIn/SignUp</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/signin-up" element={<SignIn_SignUp />} />
      </Routes>
    </BrowserRouter>
  )
}