// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // export default App
// import React from "react";
// import Child from "./Components/Child";
// import Card from "./Components/Card";
// import P1 from "./assets/images/P1.png"
// import P2 from "./assets/images/P2.jpg"
// import P3 from "./assets/images/P3.jpg"
// import P4 from "./assets/images/P4.jpg"
// import P5 from "./assets/images/P5.jpg"
// import P6 from "./assets/images/P6.jpg"

// const products = [
//   {
//     title:"Skateboard Sneakers",
//     price:"34.59",
//     description:"",
//     discount: 40,
//     image: P1
//   },
//   {
//     title:"Retro Culture Sneakers",
//     price:"44.59",
//     description:"",
//     discount: 50,
//     image: P2
//   },
//   {
//     title:"Skateboarding Sneakers",
//     price:"42.95",
//     description:"",
//     discount: 40,
//     image: P3
//   },
//   {
//     title:"Casual Sneakers",
//     price:"48.59",
//     description:"",
//     discount: 35,
//     image: P4
//   },
//   {
//     title:"Skateboarding Sneakers",
//     price:"35.59",
//     description:"",
//     discount: 30,
//     image: P5
//   },
//   {
//     title:"Basketball Sneaker",
//     price:"50.59",
//     description:"",
//     discount: 40,
//     image: P6
//   },
//   // {title:"",price:"",description:"",discount: 10,image: P1},
//   // {title:"",price:"",description:"",discount: 10,image: P1},
//   // {title:"",price:"",description:"",discount: 10,image: P1},
// ]
// const App = () => {
//   return (
//     <>
//       <div className="container">
//         { products.map((p) => (
//           <Card
//             title={p["title"]}
//             image={p["image"]}
//             price={p["price"]}
//             discount={p["discount"]}
//           />
//         ))
//       }
//       </div>
//     </>
//   )
// }
// export default App;
// import React, { Children } from 'react';
import Children from './Components/Children';

const App = () => {
  return (
    <>
      <Children>
        <h1>This element pass to parent.</h1>
      </Children>
    </>
  )
}

export default App