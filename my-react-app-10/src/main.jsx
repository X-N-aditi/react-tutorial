import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React  from 'react'


// class Based component
// class Car extends React.Component {
//   render() {
//     return <h1> Hello this is new model of car</h1>
//   }
// }

// createRoot(document.getElementById('root')).render(
//   <Car />
// )


// component constructor
// class Car extends React.Component {
//   constructor() {
//     super();
//     this.state = {color:"red"};
//   }
//   render() {
//     return <h2>hello {this.state.color} color</h2>
//   }
// }
// createRoot(document.getElementById('root')).render(
//   < Car />
// )


// props 
// class Car extends React.Component {
//   render() {
//     return <h2>Hello , i am {this.props.color} color</h2>
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car color="purple"/>
// )

// props in constructor
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//   }
//   render() {
//     return <h2>Hello i am {this.props.Model} model</h2>
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car Model="farrari"/>
// )


// state 
// class Car extends React.Component {
//   constructor(props) {
//     super(props);
//   this.state = {brand: "Ford"};
//   }
//   render() {
//     return (
//       <div>
//         <h1>My {this.state.brand} Car</h1>
//       </div>
//     );
//   }
// }
// createRoot(document.getElementById('root')).render(
//   <Car />
// )


// changing the state obj
class Car extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      brand: "ford",
      name: "Mustang",
      color:"red"
    }
  }
  changeColor = () => {
      this.setState({color:"black"});
  }
  render () {
    return <h2>hello {this.state.brand} and {this.state.name} and {this.state.color}</h2>
  }
}
createRoot(document.getElementById('root')).render(
  <Car />
)

