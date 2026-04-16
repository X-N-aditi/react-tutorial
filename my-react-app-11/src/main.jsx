import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'

// Mounting
// 1. constructor
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {favColor: "black"}
//   }
//   render() {
//     return (
//       <h1>Car fav color is {this.state.favColor}.</h1>
//     )
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car />
// )


// 2. getDerivedStateFromProps
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {favColor: "red"}
//   }
//   static getDerivedStateFromProps(props, state) {
//     return {favColor:props.favcol};
//   }
//   render() {
//     return (
//       <h1> favourite color {this.state.favColor} </h1>
//     )
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car favcol="yellow"/>
// )


// 3. ComponentDidMount
class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "red"};
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  render() {
    return (
      <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Car />
);

