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
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {favoritecolor: "red"};
//   }
//   componentDidMount() {
//     setTimeout(() => {
//       this.setState({favoritecolor: "yellow"})
//     }, 1000)
//   }
//   render() {
//     return (
//       <h1>My Favorite Color is {this.state.favoritecolor}</h1>
//     );
//   }
// }

// createRoot(document.getElementById('root')).render(
//   <Car />
// );


// component updating
// shouldComponentUpdate -----it return boolean value, that tells that react should be render or not
// by default it is true
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//     this.state = {favColor: "blue"};
//   }

//   shouldComponentUpdate() {
//     return false;
//   }

//   changeColor = () => {
//     this.setState({favColor:"grey"});
//   }
//   render() {
//     return (
//       <>
//         <h1> Car Color changes from blue to {this.state.favColor}</h1>
//         <button type="button" onClick={this.changeColor}>Change color</button>
//       </>
//     );
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car />
// )


// getSnapshotBeforeUpdate
// If the getSnapshotBeforeUpdate() method is present, you should also include the componentDidUpdate() method,
//  otherwise you will get an error.

class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {favoritecolor: "sky-blue"};
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  getSnapshotBeforeUpdate(prevProps, prevState) {
    document.getElementById("div1").innerHTML =
    "Before the update, the favorite was " + prevState.favoritecolor;
  }
  componentDidUpdate() {
    document.getElementById("div2").innerHTML =
    "The updated favorite is " + this.state.favoritecolor;
  }
  render() {
    return (
      <div>
        <h1>My Favorite Color is {this.state.favoritecolor}</h1>
        <div id="div1"></div>
        <div id="div2"></div>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <Car />
);

